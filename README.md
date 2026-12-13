# avnav-autohide-nav-widget-panels

Auto hide the widget panels on the map page (NavPage) of [AvNav](https://github.com/wellenvogel/avnav).

- After a configurable time without touching the screen (default 00:30) the left widget panel and the bottom widget bar fade out, so you see more of the chart.
- Long press (half a second, finger still) where the panels were to show them again. That long press does not reach the map, so the chart does not move and no feature info opens. A short tap there works on the map as usual, e.g. for object info. The time bar of the RWS layer plugin works the same way.
- While the panels are visible, every touch (also panning and zooming) restarts the timer. While they are hidden, panning and zooming keep them hidden.
- Switch it on or off on the map page under **Tools** → **Auto hide navigation panels**.
- Nothing is hidden while editing the layout or while a dialog is open. Other pages are not touched.
- Works together with the [scale bar plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom): with position "auto" the bar moves to the bottom left corner when the panels disappear, and back when they return.

AvNav itself can only auto hide the buttons (Display Settings → Buttons → "auto hide buttons on NavPage"), not the widgets. Both can be used together.

| Name | Value |
| --- | --- |
| Plugin | `autohide-nav-widget-panels` (shown in AvNav as `user-autohide-nav-widget-panels`) |
| Widget | none, the plugin works on its own |
| AvNav | 20261102 or newer for the zip plugin |

**Tested in a browser against the current AvNav viewer; also tested on Android.** Raspberry Pi, Linux and Windows should work (JavaScript only, no Python) but have not been tested.

## Installation

1. Download `avnav-autohide-nav-widget-panels-<version>.zip` from [Releases](../../releases).
2. AvNav main menu → **Plugins** → **Upload** → choose the zip.
3. Reload AvNav (or restart the app).

To update, upload a newer zip over the old one.

**Same on every platform.** These steps are identical on Android (app), Raspberry Pi (AvNav image or OpenPlotter), Linux and Windows, with the same zip. The only difference is where you upload from:

| Platform | Upload from | Reload (step 3) |
| --- | --- | --- |
| Android | the AvNav app itself, with the zip on the phone or tablet | close and restart the app |
| Raspberry Pi, Linux, Windows | a browser connected to that AvNav server (e.g. `http://<ip>:8080`), with the zip on the device running the browser | refresh the page |

"AvNav in the browser" is not a separate platform: install the plugin once on the server and every browser connected to it has it. The settings, however, are stored per device or browser. Plugin folders per platform: [manual](docs/MANUAL.md#installing-per-platform).

## Settings

Main menu → **User Apps** → **Autohide nav widget panels**. Settings are stored on the device itself (local storage), so each device can have its own.

| Setting | Default | Meaning |
| --- | --- | --- |
| Auto hide navigation panels | on | Switch auto hiding on or off (same as the Tools entry) |
| Hide after (mm:ss) | 00:30 | Time without touching the screen before the panels disappear; 00:00 switches it off |
| Hide left panel | on | Include the widget panel on the left |
| Hide bottom panel | on | Include the widget bar below the map |
| Show again on | long press where the panels were | Or: long press anywhere on the map |
| Button on map page | off | Extra button "Widgets" in the button bar to hide or show the panels right away |
| Fade | on | Fade out and in (about 0.3 s) instead of switching at once |

## Known limitation

AvNav has no plugin API for the Navigation tools dialog. The plugin adds its row when the dialog opens. A future AvNav version may change that dialog; the row then simply does not appear and everything else keeps working (use the settings or the "Widgets" button instead).

## Building

```sh
sh build.sh <version> [outdir]
# e.g.
sh build.sh 1.0.1
```

Creates `dist/avnav-autohide-nav-widget-panels-<version>.zip` from `src/`. Versions follow [semantic versioning](https://semver.org/); tag releases as `v<version>`.

Full manual: [English](docs/MANUAL.md) · [Deutsch](docs/HANDBUCH.md) · [Nederlands](docs/HANDLEIDING.md). Nederlandstalige korte uitleg: [README.nl.md](README.nl.md).

## License

MIT, see [LICENSE](LICENSE).
