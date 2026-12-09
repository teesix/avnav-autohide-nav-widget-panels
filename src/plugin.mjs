/*
 * autohide-nav-widget-panels __VERSION__
 * AvNav plugin: hides the widget panels on the NavPage (left panel and bottom bar)
 * after a configurable time without touching the screen.
 * A tap in the edge area where the panels were shows them again.
 *
 * MIT License - see LICENSE
 */

const NAVPAGE_ID = 'navpage';
const NAVTOOLS_TITLE = 'Navigation tools';
const CLS = 'ahnwp';
const FADE_MS = 300;
const GHOST_CLICK_MS = 400;

const DEFAULTS = {
    enabled: true,
    hideAfter: '00:30',
    hideLeft: true,
    hideBottom: true,
    showOn: 'edge',
    edgeWidth: 40,
    mapButton: false,
    fade: true
};

/** "mm:ss" -> seconds, undefined if invalid */
function parseTime(v) {
    if (typeof v === 'number') return v >= 0 ? v : undefined;
    const m = String(v === undefined ? '' : v).trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return undefined;
    const s = parseInt(m[2], 10);
    if (s > 59) return undefined;
    return parseInt(m[1], 10) * 60 + s;
}

function numberOr(v, def) {
    const n = parseFloat(v);
    return isFinite(n) ? n : def;
}

function visibleRect(el) {
    if (!el || el.getClientRects().length < 1) return undefined;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return undefined;
    return r;
}

export default async (api) => {
    const body = document.body;
    const storeKey = api.getStoreBaseKey() + '.mapButton';

    let settings = Object.assign({}, DEFAULTS);
    try {
        const saved = api.getLocalStorage('settings', {});
        if (saved && typeof saved === 'object') Object.assign(settings, saved);
    } catch (e) { /* keep defaults */ }

    // state
    let hidden = false;          // panels hidden (or fading out)
    let lastActivity = Date.now();
    let fadeTimer;
    let stripHoldUntil = 0;      // keep the strips a moment after a tap (ghost clicks)

    const timeoutSec = () => {
        const t = parseTime(settings.hideAfter);
        return t === undefined ? parseTime(DEFAULTS.hideAfter) : t;
    };
    const active = () => settings.enabled && timeoutSec() > 0 && (settings.hideLeft || settings.hideBottom);

    const navPage = () => {
        const p = document.getElementById(NAVPAGE_ID);
        return (p && p.getClientRects().length > 0) ? p : undefined;
    };
    const dialogOpen = () => !!document.querySelector('.overlay_cover_active');

    function notifyResize() {
        // lets AvNav recompute the map size; the map redraws (and the scale bar moves along)
        try { window.dispatchEvent(new Event('resize')); } catch (e) { /* ignore */ }
    }

    function applyPanelClasses() {
        body.classList.toggle(CLS + '-left', !!settings.hideLeft);
        body.classList.toggle(CLS + '-bottom', !!settings.hideBottom);
        body.classList.toggle(CLS + '-nofade', !settings.fade);
    }

    function hide() {
        if (hidden) return;
        hidden = true;
        applyPanelClasses();
        body.classList.add(CLS + '-fading');
        window.clearTimeout(fadeTimer);
        const finish = () => {
            if (!hidden) return;
            body.classList.add(CLS + '-hidden');
            notifyResize();
            updateStrips();
        };
        if (settings.fade) fadeTimer = window.setTimeout(finish, FADE_MS);
        else finish();
    }

    function show() {
        lastActivity = Date.now();
        if (!hidden) return;
        hidden = false;
        window.clearTimeout(fadeTimer);
        const wasHidden = body.classList.contains(CLS + '-hidden');
        body.classList.remove(CLS + '-hidden');
        if (wasHidden) notifyResize();
        if (settings.fade && wasHidden) {
            // let the panels take their place at opacity 0, then fade in
            void body.offsetHeight;
            window.requestAnimationFrame(() => {
                if (!hidden) body.classList.remove(CLS + '-fading');
            });
        } else {
            body.classList.remove(CLS + '-fading');
        }
        updateStrips();
    }

    // ---------- edge strips: invisible touch areas over the map ----------
    const strips = {};
    function makeStrip(name) {
        const el = document.createElement('div');
        el.className = CLS + 'Strip ' + CLS + 'Strip-' + name;
        el.style.display = 'none';
        const swallow = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
        };
        el.addEventListener('pointerdown', swallow);
        el.addEventListener('touchstart', swallow, {passive: false});
        el.addEventListener('mousedown', swallow);
        el.addEventListener('wheel', swallow, {passive: false});
        el.addEventListener('contextmenu', swallow);
        const doShow = (ev) => {
            swallow(ev);
            stripHoldUntil = Date.now() + GHOST_CLICK_MS;
            show();
            window.setTimeout(updateStrips, GHOST_CLICK_MS + 50);
        };
        el.addEventListener('pointerup', doShow);
        el.addEventListener('click', swallow);
        body.appendChild(el);
        return el;
    }
    strips.left = makeStrip('left');
    strips.bottom = makeStrip('bottom');
    strips.all = makeStrip('all');

    function place(el, r) {
        if (!r || r.width < 1 || r.height < 1) { el.style.display = 'none'; return; }
        el.style.left = r.left + 'px';
        el.style.top = r.top + 'px';
        el.style.width = r.width + 'px';
        el.style.height = r.height + 'px';
        el.style.display = 'block';
    }

    function updateStrips() {
        const page = navPage();
        const wanted = page && (hidden || Date.now() < stripHoldUntil);
        if (!wanted) {
            for (const k in strips) strips[k].style.display = 'none';
            return;
        }
        const map = visibleRect(page.querySelector('.map'));
        if (!map) {
            for (const k in strips) strips[k].style.display = 'none';
            return;
        }
        // keep the strips away from the button bar (it can lie over the map in "map float" mode)
        let right = map.right;
        const bc = visibleRect(page.querySelector('.buttonContainer'));
        if (bc && bc.left > map.left && bc.left < right) right = bc.left;
        const w = Math.max(10, numberOr(settings.edgeWidth, DEFAULTS.edgeWidth));
        if (settings.showOn === 'any') {
            place(strips.all, {left: map.left, top: map.top, width: right - map.left, height: map.height});
            strips.left.style.display = strips.bottom.style.display = 'none';
            return;
        }
        strips.all.style.display = 'none';
        if (settings.hideLeft) {
            place(strips.left, {left: map.left, top: map.top, width: w, height: map.height});
        } else strips.left.style.display = 'none';
        if (settings.hideBottom) {
            place(strips.bottom, {left: map.left, top: map.bottom - w, width: right - map.left, height: w});
        } else strips.bottom.style.display = 'none';
    }

    // ---------- activity ----------
    const activity = () => {
        if (!hidden) lastActivity = Date.now();
    };
    ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'wheel', 'keydown'].forEach((t) => {
        document.addEventListener(t, activity, {capture: true, passive: true});
    });

    // ---------- main loop ----------
    window.setInterval(() => {
        const page = navPage();
        if (!active() || !page || page.classList.contains('editing')) {
            show();
            updateStrips();
            return;
        }
        if (dialogOpen()) {
            if (!hidden) lastActivity = Date.now();
            return;
        }
        if (!hidden && Date.now() - lastActivity >= timeoutSec() * 1000) hide();
        updateStrips();
    }, 500);
    window.addEventListener('resize', () => window.setTimeout(updateStrips, 100));

    // ---------- settings ----------
    function saveSettings(nv) {
        settings = Object.assign({}, settings, nv);
        api.setLocalStorage('settings', settings);
        api.setStoreData(storeKey, !!settings.mapButton);
        applyPanelClasses();
        show();
    }

    const parameters = [
        {name: 'enabled', type: 'BOOLEAN', displayName: 'Auto hide navigation panels', default: DEFAULTS.enabled,
            description: 'Switch auto hiding on or off. Also available under Tools (Navigation tools) on the map page.'},
        {name: 'hideAfter', type: 'STRING', displayName: 'Hide after (mm:ss)', default: DEFAULTS.hideAfter,
            description: 'Time without touching the screen before the panels disappear, e.g. 00:30 or 02:00. 00:00 switches auto hiding off.',
            checker: (v) => parseTime(v) !== undefined},
        {name: 'hideLeft', type: 'BOOLEAN', displayName: 'Hide left panel', default: DEFAULTS.hideLeft,
            description: 'Hide the widget panel on the left side of the map.'},
        {name: 'hideBottom', type: 'BOOLEAN', displayName: 'Hide bottom panel', default: DEFAULTS.hideBottom,
            description: 'Hide the widget bar below the map.'},
        {name: 'showOn', type: 'SELECT', displayName: 'Show again on', default: DEFAULTS.showOn,
            list: [{label: 'tap in the edge area', value: 'edge'}, {label: 'any tap on the map', value: 'any'}],
            description: '"edge area": tap the edge of the map where the panels were. "any tap": the first tap anywhere on the map only shows the panels.'},
        {name: 'edgeWidth', type: 'NUMBER', displayName: 'Edge area width (px)', default: DEFAULTS.edgeWidth,
            condition: {showOn: 'edge'},
            description: 'Width of the invisible touch area along the left and bottom edge of the map.'},
        {name: 'mapButton', type: 'BOOLEAN', displayName: 'Button on map page', default: DEFAULTS.mapButton,
            description: 'Show an extra button in the button bar of the map page to hide or show the panels right away.'},
        {name: 'fade', type: 'BOOLEAN', displayName: 'Fade', default: DEFAULTS.fade,
            description: 'Fade the panels out and in (about 0.3 s) instead of switching at once.'}
    ];

    function openSettings(ev) {
        const values = {};
        parameters.forEach((p) => { values[p.name] = settings[p.name]; });
        api.showDialog({
            title: 'Autohide nav widget panels',
            text: 'Hides the widget panels on the map page after a while without touching the screen. Tap the edge of the map to show them again. Settings are stored on this device.',
            parameters: parameters,
            values: values,
            buttons: [
                {name: 'DBCancel', close: true},
                {name: 'DBOk', close: true, onClick: (e, current) => {
                    const nv = Object.assign({}, current);
                    if (parseTime(nv.hideAfter) === undefined) nv.hideAfter = settings.hideAfter;
                    nv.edgeWidth = numberOr(nv.edgeWidth, DEFAULTS.edgeWidth);
                    saveSettings(nv);
                }}
            ]
        }, ev);
    }

    api.registerUserButton({
        name: 'settings',
        icon: 'icon.svg',
        shortText: 'Panels',
        longText: 'Autohide nav widget panels',
        onClick: openSettings
    });

    // optional button in the button bar of the map page
    api.setStoreData(storeKey, !!settings.mapButton);
    api.registerUserButton({
        name: 'toggle',
        icon: 'icon.svg',
        shortText: 'Widgets',
        longText: 'Hide or show widget panels',
        storeKeys: {visible: storeKey},
        updateFunction: (v) => ({visible: !!v.visible}),
        onClick: () => {
            if (hidden) show();
            else if (navPage()) hide();
        }
    }, 'navpage');

    // ---------- entry in Tools -> Navigation tools ----------
    // AvNav has no API for this menu: add a row when the dialog appears.
    function setToggleState(row) {
        row.classList.toggle('active', !!settings.enabled);
        row.classList.toggle('inactive', !settings.enabled);
    }
    function injectNavTools() {
        const dialogs = document.querySelectorAll('.dialog.MainActionDialog');
        dialogs.forEach((d) => {
            const title = d.querySelector('.dialogTitle');
            if (!title || title.textContent.trim() !== NAVTOOLS_TITLE) return;
            if (d.querySelector('.' + CLS + 'Toggle')) return;
            const list = d.querySelector('.ButtonList') || d.querySelector('.listEntry')?.parentElement;
            if (!list) return;
            const row = document.createElement('div');
            row.className = 'buttonRow listEntry longText button ' + CLS + 'Toggle';
            row.innerHTML = '<div class="iconFrame"><span class="icon ' + CLS + 'Icon"></span></div>';
            setToggleState(row);
            row.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                saveSettings({enabled: !settings.enabled});
                setToggleState(row);
                api.showToast('Auto hide navigation panels: ' + (settings.enabled ? 'on' : 'off'), 2000);
            });
            list.appendChild(row);
        });
    }
    try {
        new MutationObserver(() => {
            if (document.querySelector('.dialog.MainActionDialog')) injectNavTools();
        }).observe(body, {childList: true, subtree: true});
    } catch (e) {
        if (api.log) api.log('autohide-nav-widget-panels: no Navigation tools entry: ' + e);
    }

    applyPanelClasses();
    if (api.log) api.log('autohide-nav-widget-panels __VERSION__ loaded');
};
