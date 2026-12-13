# autohide-nav-widget-panels manual for AvNav

Plugin version 1.1.0 · manual v0.8 · 13 December 2026

This manual is also available in Dutch (Nederlands) and German (Deutsch). All language versions are in the [docs folder](https://github.com/teesix/avnav-autohide-nav-widget-panels/tree/main/docs).

## Introduction

On AvNav's navigation screen, white little windows (widgets) on the left and at the bottom show data such as position, zoom, wind, depth, route, time, course and speed. They take up a large part of the chart. This plugin hides the left panel and the bottom bar automatically when you have not touched the screen for an adjustable time, and shows them again when you hold your finger for a moment where they were.

AvNav itself can only hide the button bar on the right automatically (Display Settings → Buttons → "auto hide buttons on NavPage"). That setting remains usable; together they give an almost completely free chart.

The plugin works with AvNav release 20261102 and newer. It has been tested on Android (tablet) and in a browser with the current AvNav viewer. Raspberry Pi, Linux and Windows should work (JavaScript only, no Python), but have not been tested. Installation is the same on all platforms, see **Installing per platform**.

## Files

| File | Purpose |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.1.0.zip` | The plugin. You upload this in AvNav. Download it from the [Releases page](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases), under the heading **Assets**. |

The zip contains one folder, `autohide-nav-widget-panels`, with `plugin.mjs` (the code), `plugin.css` (the hiding), `plugin.json` (version and description), `icon.svg` and `LICENSE`. Do not unzip it! Make sure your file manager app does not unzip it either.

In AvNav the plugin is called `user-autohide-nav-widget-panels`. There is no widget: the plugin starts by itself when AvNav loads.

## Quick installation

For those who already know AvNav. All steps are included, without explanation. If you want to know what you are doing and why, use the **Detailed installation with explanation** below.

1. Download `avnav-autohide-nav-widget-panels-1.1.0.zip` (or the newer version) from the [Releases page](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases) (under **Assets**) on the device you use AvNav with. Do not unzip it! Make sure your file manager app does not unzip it either.
2. **Menu** → **Plugins** → **Upload** → choose the zip. If an icon of a file with curly braces { } appears at the top right, tap it and confirm "Reload?" with **Ok**.
3. Go to the navigation screen and do not touch the screen for 30 seconds. The panels on the left and at the bottom disappear. Hold your finger still for half a second where they were to bring them back.
4. Optional: settings via **Menu** → **User Apps** → **Panels** button (Autohide nav widget panels).

You do not need to change anything in your layout. This plugin has no widget.

## Detailed installation with explanation

This explanation is for those who have never installed a plugin in AvNav before. Each step tells you what you see and why you do it. The pictures were taken on an Android tablet; on a phone or in a browser the screens look the same, only arranged differently. Allow 5 minutes.

Stuck? No problem. Ask an AI assistant to help you; Gemini and the free versions of ChatGPT and Claude can do that well. You can also ask a question, see **Questions and feedback** below.

### First: four terms

- **Navigation screen.** The main screen with the chart, where AvNav starts. In the AvNav menu it is called **Navigation**, in the English AvNav documentation "Navigation page".
- **Menu.** The **Menu** button at the top right of the navigation screen, in the button bar, opens a slide-out menu with, among others, **User Apps**, **Display Settings** and **Plugins**.
- **Button bar.** The column of buttons on the right side of the screen. Which buttons it contains differs per page.
- **Panels and widgets.** On the navigation screen there is a panel on the left and a bar at the bottom with white little windows (widgets), such as position, course, speed and time. This plugin temporarily hides those two panels, so you see more of the chart.

Unlike some other plugins, such as the scale bar plugin (which you add to a layout as a widget), with this plugin you do **not need to do anything to your layout**. The plugin works with every layout, including AvNav's own layouts (`system.default` and so on). So you do not need to open the Layouts page.

### Step 1: put the zip on your device

AvNav installs a plugin from one zip file. That file must be on the device you use AvNav with.

1. On that device, open the Releases page of this plugin:
   https://github.com/teesix/avnav-autohide-nav-widget-panels/releases
2. Look at the top version on the page (that is the newest) under the heading **Assets** and tap `avnav-autohide-nav-widget-panels-1.1.0.zip` (or the newer version).

   ![Releases page with the zip under Assets](plaatjes/A00a-releases-assets.png)

3. The browser asks where to save the file. Leave **Downloads** selected and tap **Download**.

   ![Download to Downloads](plaatjes/A00b-downloaden.png)

4. Do not unzip it! AvNav wants the zip itself. Make sure your file manager app does not unzip it either.

**Preferably download the zip directly from GitHub on the device itself**, as above. That works without problems on Android: the zip ends up in Downloads unchanged.

**Watch out with other routes.** If you send the zip to your tablet by e-mail, for example, Android or the mail app may unzip it as soon as you open the attachment. Files by Google also unzips the zip if you tap it and choose **Extract**; if the **Delete ZIP file** box is ticked, the zip is gone afterwards. You are then left with only a folder, which AvNav cannot use.

- So do not tap the zip in the file manager app. When uploading in step 2, you choose it directly from AvNav.
- Has the zip been unzipped or disappeared anyway? Download it again from the Releases page.
- Does your file manager app keep unzipping the zip? Install a different one, for example *Material Files* (free, without ads, in the Play Store). It does not unzip anything unless you ask it to.

Do you use AvNav on a Raspberry Pi, Linux or Windows via a browser? Then download the zip on the device on which that browser runs, not on the Pi itself. See **Installing per platform** below.

### Step 2: upload the plugin

1. On the navigation screen, tap **Menu** at the top right.

   ![Navigation screen with the Menu button at the top right](plaatjes/S01a-kaart-menu-knop.jpg)

2. The menu slides open. Tap **Plugins**.

   ![Menu with Plugins at the bottom](plaatjes/S01b-menu-plugins.jpg)

3. You see the list of plugins that are already installed. Tap **Upload** in the button bar.

   ![Plugins page with the Upload button](plaatjes/A00d-plugins-upload.png)

4. The window for choosing a file opens. Go to **Downloads** and tap `avnav-autohide-nav-widget-panels-1.1.0.zip` (or the newer version).

   ![Choosing the file in Downloads](plaatjes/A00c-bestand-kiezen.png)

5. After a few seconds `user-autohide-nav-widget-panels` is in the list, with a green dot and **running**. The prefix `user-` indicates that you added the plugin, and that it is not a standard part of AvNav.

   ![Plugins page with user-autohide-nav-widget-panels running](plaatjes/A01-plugin-running.png)

### Step 3: reload if AvNav asks for it

AvNav loads the plugin right after uploading. Sometimes a small icon of a file with curly braces { } (the "reload icon") appears at the top right of the title bar. It looks roughly like this:

![Reload icon](plaatjes/icoon-herladen.png)

With it AvNav tells you that plugin code has changed and that reloading is advisable. Tap it. AvNav asks "Reload?"; tap **Ok**. If you see no icon and the panels do not disappear in step 4, restart the app (Android) or refresh the page (browser).

### Step 4: check that it works

1. Go back to the navigation screen.
2. You see the panel on the left and the bar at the bottom.

   ![Navigation screen with the panels visible](plaatjes/A10-panelen-zichtbaar.jpg)

3. Do not touch the screen for 30 seconds. The panel on the left and the bar at the bottom fade and disappear. More of the chart is visible.

   ![Navigation screen with the panels hidden; the arrows point to where the panels were](plaatjes/A11-panelen-verborgen.jpg)

4. Hold your finger still for half a second where a panel was, for example where the arrows point. The panels come back. That long press does not move the chart and opens no object info. A short tap there works on the chart as usual, for example for object info.

   ![The panels are back](plaatjes/A12-panelen-terug.jpg)

Does nothing disappear? Then look below under **Troubleshooting**.

### Step 5: switching on and off via Tools

On the navigation screen you can quickly switch the automatic hiding on and off.

1. Tap **Tools** in the button bar **(1)**.
2. The **Navigation tools** window opens. It contains the line **Auto hide navigation panels** **(2)**. The line is highlighted when hiding is on.

   ![Navigation tools window with the line Auto hide navigation panels](plaatjes/A02-navigation-tools.jpg)

3. Tap the line to switch it on or off. AvNav shows a message.

### Step 6: adjust the settings (optional)

The default values are fine for now. If you want a different time than 30 seconds, for example:

1. Tap **Menu** and choose **User Apps**.

   ![Menu with User Apps](plaatjes/A03a-menu-user-apps.jpg)

2. The User Apps page opens with the text "No user app selected". That is normal. Tap **Panels** (Autohide nav widget panels) in the button bar.

   ![User Apps with the Panels button](plaatjes/A03b-user-apps-panels.png)

3. Adjust the settings. For each setting the question mark gives an explanation. What the settings do is in the chapter **Settings**.

   ![The settings window with Ok](plaatjes/A04-instellingen-ok.png)

4. Tap **Ok** to save, or **Cancel** to change nothing.

The settings are stored on the device itself: in the browser, or in the AvNav app on Android. They do not go via the server. If you use a phone and a tablet, you set them on each device separately.

### Updating and removing

- **Updating:** download the new zip and upload it the same way. AvNav reports "plugin … already exists" and asks "Update the existing plugin?"; tap **Ok**. Your settings are kept. Check the version designation by tapping `user-autohide-nav-widget-panels` on the Plugins page.
- **Disabling temporarily:** via Tools (step 5), or on the Plugins page: tap `user-autohide-nav-widget-panels` → **Config** and disable it.
- **Removing:** **Menu** → **Plugins** → tap `user-autohide-nav-widget-panels` → **Delete**. Then reload AvNav.

## Installing per platform

**Installation is the same on every platform:** **Menu** → **Plugins** → **Upload** → choose the zip. There is one zip for all platforms, because the plugin only contains JavaScript (no Python). No widget and no layout are needed. The only difference is which device you upload from.

| Platform | Where you upload | Reload if AvNav asks for it | Folder in which AvNav puts the plugin | Tested |
| --- | --- | --- | --- | --- |
| Android (AvNav app) | In the app itself. First put the zip on the phone or tablet, for example in Downloads. | Close the app and start it again | Working directory of the app, subfolder `plugins`. With Internal Storage (default) you cannot reach it with a file manager. With External Storage: `Android/data/de.wellenvogel.avnav.main/files/plugins` | yes |
| Raspberry Pi with AvNav image | In a browser on a device connected to the Pi, for example `http://<ip-of-the-pi>:8080`, or in Firefox on the Pi's screen. The zip must be on the device on which that browser runs. | Refresh the page | `/home/pi/avnav/data/plugins` | no |
| Raspberry Pi with OpenPlotter | Same: browser to the Pi, default port 8080 | Refresh the page | AvNav data folder (the folder with `avnav_server.xml`), subfolder `plugins` | no |
| Linux (package, `avnavservice`) | Browser on the same computer (`http://localhost:8080`) or on another device in the network | Refresh the page | `~/avnav/plugins` | no |
| Windows (`avnavservice`) | Browser; the AvNav icon in the system tray → **Open** opens it | Refresh the page | `C:\Users\<name>\AvNav\plugins` (the AvNav folder in your user profile) | no |

**And "AvNav in the browser"?** That is not a separate platform. A browser always shows the AvNav of a server: a Raspberry Pi, a Linux or Windows computer. You install the plugin once on that server, and after that every browser connected to the server gets it automatically: phone, tablet, laptop or the screen on board. You do not need to install anything per device.

- **Settings apply per device.** They are stored in the app or browser of the device itself (local storage), not on the server. A phone and a tablet connected to the same Pi can therefore each have their own settings. If you switch browsers, you start again with the default values.
- **Tested:** the plugin has been tested on Android (tablet) and in a browser with the current AvNav viewer.
- **Manual installation** (Pi, Linux, Windows, or Android with External Storage) is also possible: unzip the zip into the `plugins` folder above, so that `plugins/autohide-nav-widget-panels/plugin.mjs` exists, and restart AvNav. Uploading via Plugins → Upload is easier and does the same.
- **Debian packages** (system plugins) are not needed. They are meant for plugins with Python code.

Source: the AvNav documentation on [plugins](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/special/plugins.md), [Android](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/android.md), [Raspberry Pi](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/raspberry.md), [Linux](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/linux.md) and [Windows](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/windows.md). See something odd on a platform? Report it, see **Questions and feedback**.

## How it works

### Hiding

- A timer runs from the last touch of the screen (tap, swipe, drag, zoom, or mouse and keyboard on a computer).
- When the set time has passed, the left panel and the bottom bar fade in about 0.3 seconds and disappear.
- When the bottom bar disappears, the chart becomes larger. If the setting "float map behind buttons" is on (Display Settings → Map), the part of the chart underneath is revealed. The left panel always lies over the chart, so the chart underneath it is revealed.
- Nothing is hidden when the layout is in edit mode, when a dialog is open, or when you are on a page other than the navigation screen.
- Widgets on the chart itself (such as the scale bar), the button bar on the right, alarms and dialogs are not hidden.

### Showing again

- Default: long press (half a second, finger still) where a panel was: on the left where the left panel was, or at the bottom where the bottom bar was. The panels come back. That long press is not passed on to the chart: the chart does not move and no buoy or position info opens.
- A short tap there works on the chart as usual, for example for object info. The panels stay hidden.
- If your finger moves more than about 10 pixels, or you put down a second finger, it does not count as a long press and you pan or zoom as usual.
- With the setting "long press anywhere on the map" a long press works anywhere on the chart.
- Once the panels are visible again, a tap on a little window works as always. If you tap a little window to go to the instrument panels, you first long press to show the windows and then tap the window.
- The time bar of the RWS layer works the same way: a short tap goes to the chart, a long press brings the time bar back.

### Timer while you are looking

- As long as the panels are visible, every touch restarts the timer, including panning and zooming the chart.
- If they are already hidden, they stay hidden when panning and zooming. Only a long press where they were shows them again.

### On and off via Tools

On the navigation screen: **Tools** button → **Auto hide navigation panels**. The line is highlighted when automatic hiding is on. A tap switches it on or off; AvNav shows a message. If you switch it off, the panels appear immediately.

AvNav offers plugins no official way to add something to this menu. The plugin adds the line itself at the moment the menu opens. After a future AvNav update the line may therefore disappear. The rest of the plugin then keeps working. You can then switch it on and off in two other ways:

- via the settings: **Menu** → **User Apps** → **Panels** button → **Auto hide navigation panels** checkbox;
- via the **Widgets** button in the button bar of the navigation screen. You switch that button on in the same settings with **Button on map page**.

### Button on the navigation screen

If you switch on "Button on map page" in the settings, a **Widgets** button appears in the button bar on the right. It hides or shows the panels immediately, independently of the timer.

## Settings

**Menu** → **User Apps** → **Panels** button (Autohide nav widget panels). For each setting the question mark gives a short explanation. **Ok** saves, **Cancel** discards the changes. The settings are stored on the device itself: a tablet and a phone can each have their own settings.

| Setting | Default | Meaning |
| --- | --- | --- |
| Auto hide navigation panels | on | Automatic hiding on or off. The same switch as in Tools. |
| Hide after (mm:ss) | 00:30 | Time without touch until the panels disappear, for example 00:30 or 02:00 (maximum 99:59). 00:00 switches hiding off. |
| Hide left panel | on | Include the left widget panel. |
| Hide bottom panel | on | Include the bottom widget bar. |
| Show again on | long press where the panels were | Long press where the panels were, or anywhere on the chart (long press anywhere on the map). |
| Button on map page | off | Extra "Widgets" button in the button bar. |
| Fade | on | Short fade when hiding and showing, or switch immediately. |

## Together with the scale bar

The [scale bar plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) with position "auto" finds the free bottom-left corner by itself, next to the left panel and above the bottom bar. It does not count hidden panels. When the little windows disappear, the bar moves to the real bottom-left corner by itself; when they come back, it moves along again. You do not need to set anything on the scale bar.

If the scale bar sits in the corner where a panel was, a long press on the bar brings the panels back. The bar itself does nothing when touched, so nothing is lost.

## Troubleshooting

| What you see | Solution |
| --- | --- |
| Panels never disappear | Check Tools → Auto hide navigation panels (must be highlighted) and Hide after (not 00:00). If the layout is in edit mode or a dialog is open, nothing is hidden. |
| Line missing in Tools | Check on the Plugins page whether `user-autohide-nav-widget-panels` is active and reload AvNav. If it is missing after an AvNav update, use the settings (**Menu** → **User Apps** → **Panels**) or the **Widgets** button (switch it on with **Button on map page** in those settings). |
| Cannot find the settings | **Menu** → **User Apps** → **Panels** button. If it is not there, the plugin is not loaded: reload AvNav. |
| Panels do not come back | Keep your finger really still for half a second where a panel was. Or choose Show again on: long press anywhere on the map. |
| A short tap gives object info instead of the panels | That is intended: a short tap works on the chart, a long press brings the panels back. |
| Buttons on the right stay visible | AvNav hides those itself: Display Settings → Buttons → auto hide buttons on NavPage. |

## Questions and feedback

Do you have a question, does something not work, or do you have an idea? Use the [Discussions](https://github.com/teesix/avnav-autohide-nav-widget-panels/discussions) page of this plugin.

- **Reading** is possible for everyone, also without an account.
- **Asking a question or replying** is only possible with a (free) GitHub account. You can create one at [github.com/signup](https://github.com/signup).
- Mention in your message your AvNav version, your device and the version of the plugin. A screenshot helps a lot.

## License

MIT, © 2026 teesix. See [LICENSE](https://github.com/teesix/avnav-autohide-nav-widget-panels/blob/main/LICENSE).
