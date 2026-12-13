# Handleiding autohide-nav-widget-panels voor AvNav

Plugin versie 1.1.0 · handleiding v0.8 · 13 december 2026

Deze handleiding is er ook in het Engels (English) en het Duits (Deutsch). Alle taalversies staan in de [map docs](https://github.com/teesix/avnav-autohide-nav-widget-panels/tree/main/docs).

## Inleiding

Op het navigatiescherm van AvNav staan links en onder witte venstertjes (widgets) met gegevens als positie, zoom, wind, diepte, route, tijd, koers en snelheid. Ze nemen een flink deel van de kaart weg. Deze plugin verbergt het linker paneel en de onderbalk automatisch als je het scherm een instelbare tijd niet aanraakt, en toont ze weer als je even je vinger houdt op de plek waar ze stonden.

AvNav kan zelf alleen de knoppenbalk rechts automatisch verbergen (Display Settings → Buttons → "auto hide buttons on NavPage"). Die instelling blijft gewoon bruikbaar; samen geven ze een bijna volledig vrije kaart.

De plugin werkt op AvNav release 20261102 en nieuwer. Hij is getest op Android (tablet) en in een browser met de actuele AvNav-viewer. Raspberry Pi, Linux en Windows zouden moeten werken (alleen JavaScript, geen Python), maar zijn niet getest. De installatie is op alle platforms hetzelfde, zie **Installeren per platform**.

## Bestanden

| Bestand | Waarvoor |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.1.0.zip` | De plugin. Deze upload je in AvNav. Te downloaden op de [Releases-pagina](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases), onder het kopje **Assets**. |

In de zip zit één map, `autohide-nav-widget-panels`, met `plugin.mjs` (de code), `plugin.css` (het verbergen), `plugin.json` (versie en omschrijving), `icon.svg` en `LICENSE`. Pak de zip niet uit! Let op dat je bestandsbeheer-app dat ook niet doet.

De plugin heet in AvNav `user-autohide-nav-widget-panels`. Er is geen widget: de plugin start vanzelf als AvNav laadt.

## Snelle installatie

Voor wie AvNav al kent. Alle stappen staan erin, zonder uitleg. Wil je weten wat je doet en waarom, gebruik dan de **Uitgebreide installatie met uitleg** hieronder.

1. Download `avnav-autohide-nav-widget-panels-1.1.0.zip` (of de nieuwere versie) van de [Releases-pagina](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases) (onder **Assets**) op het apparaat waarmee je AvNav bedient. Pak de zip niet uit! Let op dat je bestandsbeheer-app dat ook niet doet.
2. **Menu** → **Plugins** → **Upload** → kies de zip. Verschijnt er rechtsboven een icoontje van een bestandje met accolades { }, tik erop en bevestig "Reload?" met **Ok**.
3. Ga naar het navigatiescherm en raak het scherm 30 seconden niet aan. De panelen links en onder verdwijnen. Houd je vinger een halve seconde stil op de plek waar ze stonden om ze terug te halen.
4. Optioneel: instellingen via **Menu** → **User Apps** → knop **Panels** (Autohide nav widget panels).

Je hoeft niets aan je layout te veranderen. Deze plugin heeft geen widget.

## Uitgebreide installatie met uitleg

Deze uitleg is voor wie nog niet eerder een plugin in AvNav heeft geïnstalleerd. Bij elke stap staat wat je ziet en waarom je het doet. De plaatjes zijn gemaakt op een Android-tablet; op een telefoon of in een browser zien de schermen er hetzelfde uit, alleen anders verdeeld. Reken op 5 minuten.

Kom je er niet uit? Geen probleem. Vraag een AI-assistent om je te helpen; Gemini en de gratis versies van ChatGPT en Claude kunnen dat prima. Je kunt ook een vraag stellen, zie **Vragen en meldingen** hieronder.

### Even vooraf: vier begrippen

- **Navigatiescherm.** Het hoofdscherm met de kaart, waarmee AvNav start. In het menu van AvNav heet het **Navigation**, in de Engelse AvNav-documentatie "Navigation page".
- **Menu.** De knop **Menu** bovenaan rechts op het navigatiescherm, in de knoppenbalk, opent een uitschuifmenu met onder meer **User Apps**, **Display Settings** en **Plugins**.
- **Knoppenbalk.** De kolom met knoppen aan de rechterkant van het scherm. Welke knoppen erin staan, verschilt per pagina.
- **Panelen en widgets.** Op het navigatiescherm staan links een paneel en onderin een balk met witte venstertjes (widgets), zoals positie, koers, snelheid en tijd. Deze plugin verbergt die twee panelen tijdelijk, zodat je meer kaart ziet.

Anders dan bij sommige andere plugins, zoals bijvoorbeeld de schaalbalk-plugin (die je als widget aan een layout toevoegt), hoef je bij deze plugin **niets aan je layout** te doen. De plugin werkt met elke layout, ook met de layouts van AvNav zelf (`system.default` enzovoort). Je hoeft de Layouts-pagina dus niet te openen.

### Stap 1: de zip op je apparaat zetten

AvNav installeert een plugin uit één zip-bestand. Dat bestand moet op het apparaat staan waarmee je AvNav bedient.

1. Open op dat apparaat de Releases-pagina van deze plugin:
   https://github.com/teesix/avnav-autohide-nav-widget-panels/releases
2. Kijk bij de bovenste versie op de pagina (dat is de nieuwste) onder het kopje **Assets** en tik op `avnav-autohide-nav-widget-panels-1.1.0.zip` (of de nieuwere versie).

   ![Releases-pagina met de zip onder Assets](plaatjes/A00a-releases-assets.png)

3. De browser vraagt waar het bestand moet komen. Laat **Downloads** staan en tik op **Downloaden**.

   ![Downloaden naar Downloads](plaatjes/A00b-downloaden.png)

4. Pak de zip niet uit! AvNav wil de zip zelf. Let op dat je bestandsbeheer-app dat ook niet doet.

**Download de zip het liefst direct van GitHub op het apparaat zelf**, zoals hierboven. Dat werkt op Android zonder problemen: de zip komt ongewijzigd in Downloads.

**Let op bij andere routes.** Stuur je de zip bijvoorbeeld per mail naar je tablet, dan kan het gebeuren dat Android of de mail-app hem bij het openen van de bijlage meteen uitpakt. Ook Files van Google pakt de zip uit als je hem aantikt en **Extract** (Uitpakken) kiest; staat daarbij het vinkje **Delete ZIP file** aan, dan is de zip daarna weg. Je houdt dan alleen een map over, en die kan AvNav niet gebruiken.

- Tik de zip in de bestandsbeheer-app dus niet aan. Bij het uploaden in stap 2 kies je hem rechtstreeks vanuit AvNav.
- Is de zip toch uitgepakt of verdwenen? Download hem dan opnieuw van de Releases-pagina.
- Blijft je bestandsbeheer-app de zip uitpakken? Installeer dan een andere, bijvoorbeeld *Material Files* (gratis, zonder reclame, in de Play Store). Die pakt niets uit zonder dat je erom vraagt.

Gebruik je AvNav op een Raspberry Pi, Linux of Windows via een browser? Dan download je de zip op het apparaat waarop die browser draait, niet op de Pi zelf. Zie hieronder bij **Installeren per platform**.

### Stap 2: de plugin uploaden

1. Tik op het navigatiescherm rechtsboven op **Menu**.

   ![Navigatiescherm met de knop Menu rechtsboven](plaatjes/S01a-kaart-menu-knop.jpg)

2. Het menu schuift open. Tik op **Plugins**.

   ![Menu met Plugins onderaan](plaatjes/S01b-menu-plugins.jpg)

3. Je ziet de lijst met plugins die al geïnstalleerd zijn. Tik in de knoppenbalk op **Upload**.

   ![Plugins-pagina met de knop Upload](plaatjes/A00d-plugins-upload.png)

4. Het venster om een bestand te kiezen opent. Ga naar **Downloads** en tik op `avnav-autohide-nav-widget-panels-1.1.0.zip` (of de nieuwere versie).

   ![Bestand kiezen in Downloads](plaatjes/A00c-bestand-kiezen.png)

5. Na een paar seconden staat `user-autohide-nav-widget-panels` in de lijst, met een groen bolletje en **running**. Het voorvoegsel `user-` geeft aan dat jij de plugin hebt toegevoegd, en dat deze geen standaard onderdeel is van AvNav.

   ![Plugins-pagina met user-autohide-nav-widget-panels running](plaatjes/A01-plugin-running.png)

### Stap 3: herladen als AvNav erom vraagt

AvNav laadt de plugin direct na het uploaden. Soms verschijnt rechtsboven in de titelbalk een klein icoontje van een bestandje met accolades { } (het "herlaad-icoontje"). Het ziet er ongeveer zo uit:

![Herlaad-icoontje](plaatjes/icoon-herladen.png)

AvNav laat daarmee weten dat er plugin-code is veranderd en dat herladen verstandig is. Tik erop. AvNav vraagt "Reload?"; tik op **Ok**. Zie je geen icoontje en verdwijnen de panelen in stap 4 niet, herstart dan de app (Android) of vernieuw de pagina (browser).

### Stap 4: kijken of het werkt

1. Ga terug naar het navigatiescherm.
2. Je ziet het paneel links en de balk onderin.

   ![Navigatiescherm met de panelen zichtbaar](plaatjes/A10-panelen-zichtbaar.jpg)

3. Raak het scherm 30 seconden niet aan. Het paneel links en de balk onderin vervagen en verdwijnen. De kaart is voor een groter deel zichtbaar.

   ![Navigatiescherm met de panelen verborgen; de pijlen wijzen naar de plekken waar de panelen stonden](plaatjes/A11-panelen-verborgen.jpg)

4. Houd je vinger een halve seconde stil op de plek waar een paneel stond, bijvoorbeeld waar de pijlen naar wijzen. De panelen komen terug. Dat lange drukken verschuift de kaart niet en opent geen objectinfo. Een korte tik op die plek werkt gewoon op de kaart, bijvoorbeeld voor objectinfo.

   ![De panelen zijn terug](plaatjes/A12-panelen-terug.jpg)

Verdwijnt er niets? Kijk dan hieronder bij **Problemen oplossen**.

### Stap 5: aan- en uitzetten via Tools

Op het navigatiescherm kun je het automatisch verbergen snel aan- en uitzetten.

1. Tik in de knoppenbalk op **Tools** **(1)**.
2. Het venster **Navigation tools** opent. Daarin staat de regel **Auto hide navigation panels** **(2)**. De regel licht op als het verbergen aan staat.

   ![Venster Navigation tools met de regel Auto hide navigation panels](plaatjes/A02-navigation-tools.jpg)

3. Tik op de regel om het aan of uit te zetten. AvNav toont een melding.

### Stap 6: instellingen aanpassen (optioneel)

De standaardwaarden zijn voorlopig goed. Wil je bijvoorbeeld een andere tijd dan 30 seconden:

1. Tik op **Menu** en kies **User Apps**.

   ![Menu met User Apps](plaatjes/A03a-menu-user-apps.jpg)

2. De pagina User Apps opent met de tekst "No user app selected". Dat is normaal. Tik in de knoppenbalk op **Panels** (Autohide nav widget panels).

   ![User Apps met de knop Panels](plaatjes/A03b-user-apps-panels.png)

3. Pas de instellingen aan. Bij elke instelling geeft het vraagteken uitleg. Wat de instellingen doen staat in het hoofdstuk **Instellingen**.

   ![Het instellingenvenster met Ok](plaatjes/A04-instellingen-ok.png)

4. Tik op **Ok** om op te slaan, of op **Cancel** om niets te veranderen.

De instellingen worden op het apparaat zelf bewaard: in de browser, of in de AvNav-app op Android. Ze gaan niet via de server. Gebruik je een telefoon en een tablet, dan stel je ze op elk apparaat apart in.

### Bijwerken en verwijderen

- **Bijwerken:** download de nieuwe zip en upload hem op dezelfde manier. AvNav vraagt "plugin … already exists" / "Update the existing plugin?"; tik op **Ok**. Je instellingen blijven bewaard. Controleer de versieaanduiding door op de Plugins-pagina op `user-autohide-nav-widget-panels` te tikken.
- **Tijdelijk uitzetten:** via Tools (stap 5), of op de Plugins-pagina: tik op `user-autohide-nav-widget-panels` → **Config** en schakel hem uit.
- **Verwijderen:** **Menu** → **Plugins** → tik op `user-autohide-nav-widget-panels` → **Delete**. Herlaad daarna AvNav.

## Installeren per platform

**De installatie is op elk platform hetzelfde:** **Menu** → **Plugins** → **Upload** → kies de zip. Er is één zip voor alle platforms, want de plugin bevat alleen JavaScript (geen Python). Er is geen widget en geen layout nodig. Het enige verschil is vanaf welk apparaat je uploadt.

| Platform | Waar je uploadt | Herladen als AvNav erom vraagt | Map waarin AvNav de plugin zet | Getest |
| --- | --- | --- | --- | --- |
| Android (AvNav-app) | In de app zelf. Zet de zip eerst op de telefoon of tablet, bijvoorbeeld in Downloads. | App afsluiten en opnieuw starten | Werkmap van de app, submap `plugins`. Bij Internal Storage (standaard) kun je daar niet bij met een bestandsbeheerder. Bij External Storage: `Android/data/de.wellenvogel.avnav.main/files/plugins` | ja |
| Raspberry Pi met AvNav-image | In een browser op een apparaat dat met de Pi verbonden is, bijvoorbeeld `http://<ip-van-de-pi>:8080`, of in Firefox op het scherm van de Pi. De zip moet op het apparaat staan waarop die browser draait. | Pagina vernieuwen | `/home/pi/avnav/data/plugins` | nee |
| Raspberry Pi met OpenPlotter | Idem: browser naar de Pi, standaard poort 8080 | Pagina vernieuwen | Datamap van AvNav (de map met `avnav_server.xml`), submap `plugins` | nee |
| Linux (pakket, `avnavservice`) | Browser op dezelfde computer (`http://localhost:8080`) of op een ander apparaat in het netwerk | Pagina vernieuwen | `~/avnav/plugins` | nee |
| Windows (`avnavservice`) | Browser; het AvNav-icoon in het systeemvak → **Open** opent hem | Pagina vernieuwen | `C:\Users\<naam>\AvNav\plugins` (de map AvNav in je gebruikersprofiel) | nee |

**En "AvNav in de browser"?** Dat is geen apart platform. Een browser toont altijd de AvNav van een server: een Raspberry Pi, een Linux- of Windows-computer. Je installeert de plugin één keer op die server, en daarna krijgt elke browser die met de server verbonden is hem automatisch: telefoon, tablet, laptop of het scherm aan boord. Je hoeft niets per apparaat te installeren.

- **Instellingen gelden per apparaat.** Ze worden bewaard in de app of browser van het apparaat zelf (local storage), niet op de server. Een telefoon en een tablet aan dezelfde Pi kunnen dus elk hun eigen instellingen hebben. Wissel je van browser, dan begin je weer met de standaardwaarden.
- **Getest** is de plugin op Android (tablet) en in een browser met de actuele AvNav-viewer.
- **Handmatig installeren** (Pi, Linux, Windows, of Android met External Storage) kan ook: pak de zip uit in de map `plugins` hierboven, zodat er `plugins/autohide-nav-widget-panels/plugin.mjs` staat, en herstart AvNav. Uploaden via Plugins → Upload is eenvoudiger en doet hetzelfde.
- **Debian-pakketten** (system-plugins) zijn niet nodig. Die zijn bedoeld voor plugins met Python-code.

Bron: de AvNav-documentatie over [plugins](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/special/plugins.md), [Android](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/android.md), [Raspberry Pi](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/raspberry.md), [Linux](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/linux.md) en [Windows](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/windows.md). Zie je op een platform iets geks? Meld het, zie **Vragen en meldingen**.

## Hoe het werkt

### Verbergen

- Een timer loopt vanaf de laatste aanraking van het scherm (tik, vegen, slepen, zoomen, of muis en toetsenbord op een computer).
- Is de ingestelde tijd voorbij, dan vervagen het linker paneel en de onderbalk in ongeveer 0,3 seconde en verdwijnen ze.
- Verdwijnt de onderbalk, dan wordt de kaart groter. Staat de instelling "float map behind buttons" aan (Display Settings → Map), dan komt het stuk kaart eronder vrij. Het linker paneel ligt altijd over de kaart, dus daar komt de kaart eronder vrij.
- Er wordt niets verborgen als de layout in bewerkmodus staat, als er een dialoog open is, of als je op een andere pagina bent dan het navigatiescherm.
- Widgets op de kaart zelf (zoals de schaalbalk), de knoppenbalk rechts, alarmen en dialogen worden niet verborgen.

### Weer tonen

- Standaard: druk lang (een halve seconde, vinger stil) op de plek waar een paneel stond: links waar het linker paneel stond, of onder waar de onderbalk stond. De panelen komen terug. Dat lange drukken gaat niet door naar de kaart: de kaart verschuift niet en er gaat geen boei- of positie-info open.
- Een korte tik op die plek werkt gewoon op de kaart, bijvoorbeeld voor objectinfo. De panelen blijven dan verborgen.
- Beweegt je vinger meer dan ongeveer 10 pixels, of zet je een tweede vinger neer, dan telt het niet als lang drukken en schuif of zoom je gewoon.
- Met de instelling "long press anywhere on the map" werkt lang drukken overal op de kaart.
- Zijn de panelen weer zichtbaar, dan werkt een tik op een venstertje zoals altijd. Wie op een venstertje tikt om naar de instrumentpanelen te gaan, drukt dus eerst lang om de venstertjes te tonen en tikt dan op het venstertje.
- De tijdbalk van de RWS-laag werkt op dezelfde manier: kort tikken gaat naar de kaart, lang drukken haalt de tijdbalk terug.

### Timer tijdens het kijken

- Zolang de panelen zichtbaar zijn, start elke aanraking de timer opnieuw, ook schuiven en zoomen op de kaart.
- Zijn ze al verborgen, dan blijven ze verborgen bij schuiven en zoomen. Alleen lang drukken waar ze stonden toont ze weer.

### Aan en uit via Tools

Op het navigatiescherm: knop **Tools** → **Auto hide navigation panels**. De regel licht op als het automatisch verbergen aan staat. Een tik zet het aan of uit; AvNav toont een melding. Zet je het uit, dan verschijnen de panelen direct.

AvNav biedt plugins geen officiële manier om iets aan dit menu toe te voegen. De plugin voegt de regel zelf toe op het moment dat het menu opent. Na een toekomstige AvNav-update kan de regel daardoor wegvallen. De rest van de plugin blijft dan werken. Aan en uit kan dan op twee andere manieren:

- via de instellingen: **Menu** → **User Apps** → knop **Panels** → vinkje **Auto hide navigation panels**;
- via de knop **Widgets** in de knoppenbalk van het navigatiescherm. Die knop zet je aan in diezelfde instellingen met **Button on map page**.

### Knop op het navigatiescherm

Zet je in de instellingen "Button on map page" aan, dan komt er een knop **Widgets** in de knoppenbalk rechts. Die verbergt of toont de panelen direct, los van de timer.

## Instellingen

**Menu** → **User Apps** → knop **Panels** (Autohide nav widget panels). Bij elke instelling geeft het vraagteken een korte uitleg. Met **Ok** sla je op, met **Cancel** gooi je de wijzigingen weg. De instellingen worden op het apparaat zelf bewaard: een tablet en een telefoon kunnen elk hun eigen instellingen hebben.

| Instelling | Standaard | Betekenis |
| --- | --- | --- |
| Auto hide navigation panels | aan | Automatisch verbergen aan of uit. Dezelfde schakelaar als in Tools. |
| Hide after (mm:ss) | 00:30 | Tijd zonder aanraking tot de panelen verdwijnen, bijvoorbeeld 00:30 of 02:00 (maximaal 99:59). 00:00 zet het verbergen uit. |
| Hide left panel | aan | Het linker widgetpaneel meenemen. |
| Hide bottom panel | aan | De onderste widgetbalk meenemen. |
| Show again on | long press where the panels were | Lang drukken waar de panelen stonden, of overal op de kaart (long press anywhere on the map). |
| Button on map page | uit | Extra knop "Widgets" in de knoppenbalk. |
| Fade | aan | Korte vervaging bij verbergen en tonen, of direct wisselen. |

## Samen met de schaalbalk

De [schaalbalk-plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) met positie "auto" zoekt zelf de vrije hoek linksonder, naast het linker paneel en boven de onderbalk. Verborgen panelen telt hij niet mee. Verdwijnen de venstertjes, dan schuift de balk vanzelf naar de echte hoek linksonder; komen ze terug, dan schuift hij weer mee. Aan de schaalbalk hoef je niets in te stellen.

Staat de schaalbalk in de hoek op een plek waar een paneel stond, dan haalt lang drukken op de balk de panelen terug. De balk zelf doet niets bij aanraken, dus er gaat niets verloren.

## Problemen oplossen

| Wat je ziet | Oplossing |
| --- | --- |
| Panelen verdwijnen nooit | Controleer Tools → Auto hide navigation panels (moet oplichten) en Hide after (niet 00:00). Staat de layout in bewerkmodus of is er een dialoog open, dan wordt niets verborgen. |
| Regel ontbreekt in Tools | Controleer op de Plugins-pagina of `user-autohide-nav-widget-panels` actief is en herlaad AvNav. Ontbreekt hij na een AvNav-update, gebruik dan de instellingen (**Menu** → **User Apps** → **Panels**) of de knop **Widgets** (aanzetten met **Button on map page** in die instellingen). |
| Instellingen niet te vinden | **Menu** → **User Apps** → knop **Panels**. Staat die er niet, dan is de plugin niet geladen: herlaad AvNav. |
| Panelen komen niet terug | Houd je vinger echt stil, een halve seconde, op de plek waar een paneel stond. Of kies Show again on: long press anywhere on the map. |
| Korte tik geeft objectinfo in plaats van de panelen | Dat is de bedoeling: kort tikken werkt op de kaart, lang drukken haalt de panelen terug. |
| Knoppen rechts blijven staan | Die verbergt AvNav zelf: Display Settings → Buttons → auto hide buttons on NavPage. |

## Vragen en meldingen

Heb je een vraag, werkt iets niet, of heb je een idee? Gebruik de pagina [Discussions](https://github.com/teesix/avnav-autohide-nav-widget-panels/discussions) van deze plugin.

- **Lezen** kan iedereen, ook zonder account.
- **Een vraag stellen of reageren** kan alleen met een (gratis) GitHub-account. Een account maak je aan op [github.com/signup](https://github.com/signup).
- Vermeld in je bericht je AvNav-versie, je apparaat en de versie van de plugin. Een screenshot helpt veel.

## Licentie

MIT, © 2026 teesix. Zie [LICENSE](https://github.com/teesix/avnav-autohide-nav-widget-panels/blob/main/LICENSE).
