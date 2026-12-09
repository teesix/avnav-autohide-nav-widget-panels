# Manual autohide-nav-widget-panels for AvNav

Version 1.0.1 · 9 December 2026

Other languages: [Nederlands](HANDLEIDING.md) · [Deutsch](HANDBUCH.md)

## Introduction

The map page of AvNav shows white boxes (widgets) on the left and at the bottom, with data such as position, zoom, wind, depth, route, time, course and speed. They cover a good part of the chart. This plugin hides the left panel and the bottom bar automatically when you have not touched the screen for a configurable time, and shows them again as soon as you touch the edge of the map.

AvNav itself can only auto hide the button bar on the right (Display Settings → Buttons → "auto hide buttons on NavPage"). That setting can still be used; together they give an almost completely free chart.

The plugin works with AvNav release 20261102 and newer. It has been tested in a browser against the current AvNav viewer, not yet on Android. Raspberry Pi, Linux and Windows should work (JavaScript only, no Python), but have not been tested.

## Files

| File | Purpose |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.0.1.zip` | The plugin. Upload this in AvNav. Download it from [Releases](../../../releases). |

The zip contains one folder, `autohide-nav-widget-panels`, with `plugin.mjs` (the code), `plugin.css` (hiding and the touch strips), `plugin.json` (version and description), `icon.svg` and `LICENSE`. You do not need to unpack the zip.

In AvNav the plugin is called `user-autohide-nav-widget-panels`. There is no widget: the plugin starts by itself when AvNav loads.

## Installation

1. Main menu → **Plugins** → **Upload** → choose the zip.
2. Reload AvNav, or close and restart the app.
3. Go to the map page. After 30 seconds without touching the screen the panels disappear.

Updating works the same way: upload a newer zip over the old one. Your settings are kept.

Removing: main menu → **Plugins** → `user-autohide-nav-widget-panels` → delete. You can also switch it off temporarily on that page (disable), or with the switch in Tools.

## How it works

### Hiding

- A timer runs from the last touch of the screen (tap, swipe, drag, zoom, or mouse and keyboard on a computer).
- When the configured time has passed, the left panel and the bottom bar fade out in about 0.3 seconds and disappear.
- When the bottom bar disappears, the map gets bigger. In "map float" mode the part of the chart underneath becomes visible. The left panel always lies over the map, so there the chart underneath becomes visible.
- Nothing is hidden while the layout is in edit mode, while a dialog is open, or when you are on a page other than the map page.
- Widgets on the map itself (such as the scale bar), the button bar on the right, alarms and dialogs are not hidden.

### Showing again

- By default: tap the edge of the map, on the left or at the bottom. An invisible touch strip, 40 pixels wide, lies there. That tap does not reach the map: the chart does not move and no buoy or position info opens.
- With the setting "any tap on the map", every tap on the map shows the panels; that first tap does nothing else.
- Once the panels are visible again, a tap on a widget works as usual. If you normally tap a widget to go to the instrument panels, you now first tap the edge to show the widgets and then tap the widget.

### Timer while you look around

- As long as the panels are visible, every touch restarts the timer, including panning and zooming the map.
- When they are already hidden, they stay hidden while you pan and zoom. Only a tap on the edge shows them again.

### On and off via Tools

On the map page: button **Tools** → **Auto hide navigation panels**. The entry is highlighted when auto hiding is on. A tap switches it on or off; AvNav briefly shows a message. When you switch it off, the panels appear right away.

AvNav offers plugins no official way to add something to this menu. The plugin adds the entry itself when the menu opens. A future AvNav update may therefore make the entry disappear. The rest of the plugin keeps working; you can then switch it on and off in the settings or with the "Widgets" button.

### Button on the map page

If you switch on "Button on map page" in the settings, a **Widgets** button appears in the button bar on the right. It hides or shows the panels right away, independent of the timer.

## Settings

Main menu → **User Apps** → **Autohide nav widget panels**. The question mark next to each setting gives a short explanation. **Ok** saves, **Cancel** discards the changes. The settings are stored on the device itself: a tablet and a phone can each have their own settings.

| Setting | Default | Meaning |
| --- | --- | --- |
| Auto hide navigation panels | on | Auto hiding on or off. The same switch as in Tools. |
| Hide after (mm:ss) | 00:30 | Time without touching the screen before the panels disappear, for example 00:30 or 02:00 (at most 99:59). 00:00 switches hiding off. |
| Hide left panel | on | Include the widget panel on the left. |
| Hide bottom panel | on | Include the widget bar at the bottom. |
| Show again on | tap in the edge area | Tap the edge, or any tap on the map (any tap on the map). |
| Edge area width (px) | 40 | Width of the invisible touch strip. Only shown with "tap in the edge area". |
| Button on map page | off | Extra button "Widgets" in the button bar. |
| Fade | on | Short fade when hiding and showing, or switch at once. |

## Together with the scale bar

The [scale bar plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) with position "auto" finds the free bottom left corner itself, next to the left panel and above the bottom bar. It ignores hidden panels. When the panels disappear, the bar moves to the real bottom left corner by itself; when they come back, it moves along again. You do not need to change anything on the scale bar.

In the corner the touch strip lies over the scale bar. A tap on the bar then shows the panels. The bar itself does nothing on a tap, so nothing is lost.

## Troubleshooting

| What you see | Solution |
| --- | --- |
| Panels never disappear | Check Tools → Auto hide navigation panels (must be highlighted) and Hide after (not 00:00). In layout edit mode or with a dialog open nothing is hidden. |
| Entry missing in Tools | Check on the Plugins page that `user-autohide-nav-widget-panels` is active and reload AvNav. If it is missing after an AvNav update, use the settings or the "Widgets" button. |
| Cannot find the settings | Expand main menu → User Apps. If nothing is listed, the plugin is not loaded: reload AvNav. |
| Tap on the edge does nothing | Increase Edge area width, or choose Show again on: any tap on the map. |
| The map reacts to the first tap | You tapped outside the edge. Tap closer to the left or bottom edge, or choose "any tap on the map". |
| Buttons on the right stay visible | AvNav hides those itself: Display Settings → Buttons → auto hide buttons on NavPage. |

## License

MIT, © 2026 teesix. See [LICENSE](../LICENSE).
