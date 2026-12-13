# Venstertjes automatisch verbergen in AvNav (Nederlands)

Verbergt op de kaartpagina van AvNav het linker widgetpaneel en de onderbalk als je het scherm een tijdje niet aanraakt (standaard 00:30). Druk lang (een halve seconde) op de plek waar ze stonden om ze weer te tonen; een korte tik werkt gewoon op de kaart. Getest in een browser met de actuele AvNav; nog niet getest op Android.

De volledige handleiding staat in [docs/HANDLEIDING.md](docs/HANDLEIDING.md). Ook in het [Engels](docs/MANUAL.md) en [Duits](docs/HANDBUCH.md).

## Installeren

1. Download `avnav-autohide-nav-widget-panels-<versie>.zip` bij [Releases](../../releases).
2. Hoofdmenu → **Plugins** → **Upload** → kies de zip.
3. AvNav herladen of de app opnieuw starten. Er is geen widget nodig.

Bijwerken: nieuwe zip uploaden over de oude heen.

**Op elk platform hetzelfde.** Deze stappen zijn gelijk op Android (app), Raspberry Pi (AvNav-image of OpenPlotter), Linux en Windows, met dezelfde zip. Het enige verschil is vanaf waar je uploadt:

| Platform | Uploaden vanaf | Herladen (stap 3) |
| --- | --- | --- |
| Android | de AvNav-app zelf, met de zip op de telefoon of tablet | app afsluiten en opnieuw starten |
| Raspberry Pi, Linux, Windows | een browser die met die AvNav-server verbonden is (bijv. `http://<ip>:8080`), met de zip op het apparaat waarop de browser draait | pagina vernieuwen |

"AvNav in de browser" is geen apart platform: installeer de plugin één keer op de server, dan heeft elke browser die ermee verbonden is hem. De instellingen worden wel per apparaat of browser bewaard. Mappen per platform: [handleiding](docs/HANDLEIDING.md#installeren-per-platform).

## Gebruik

- Aan/uit: kaartpagina → **Tools** → **Auto hide navigation panels**. De regel licht op als het aan staat.
- Instellingen: hoofdmenu → **User Apps** → **Autohide nav widget panels**. Ze worden op het apparaat zelf bewaard.
- Zijn de panelen verborgen, dan haalt lang drukken op de plek waar ze stonden ze terug, zonder dat de kaart iets doet. Een korte tik daar werkt gewoon op de kaart (objectinfo). Daarna werkt een tik op een venstertje weer zoals altijd, bijvoorbeeld doorschakelen naar de instrumentpanelen.

## Problemen

| Wat je ziet | Oplossing |
| --- | --- |
| Panelen verdwijnen nooit | Controleer Tools → Auto hide navigation panels (moet oplichten) en Hide after (niet 00:00); in de bewerkmodus en met een open dialoog wordt niets verborgen |
| Regel ontbreekt in Tools | Controleer op de Plugins-pagina of `user-autohide-nav-widget-panels` actief is. Na een AvNav-update kan de regel wegvallen; gebruik dan de instellingen of de knop "Widgets" |
| Panelen komen niet terug | Houd je vinger een halve seconde stil op de plek waar een paneel stond, of kies Show again on: long press anywhere on the map |
| Knoppen rechts blijven staan | Die verbergt AvNav zelf: Display Settings → Buttons → auto hide buttons on NavPage |

De instellingen staan beschreven in [README.md](README.md#settings).

## Licentie

MIT, © 2026 teesix. Zie [LICENSE](LICENSE).
