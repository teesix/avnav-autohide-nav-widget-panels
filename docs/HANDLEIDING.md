# Handleiding autohide-nav-widget-panels voor AvNav

Versie 1.0.1 · 9 december 2026

Andere talen: [English](MANUAL.md) · [Deutsch](HANDBUCH.md)

## Inleiding

Op de kaartpagina van AvNav staan links en onder witte venstertjes (widgets) met gegevens als positie, zoom, wind, diepte, route, tijd, koers en snelheid. Ze nemen een flink deel van de kaart weg. Deze plugin verbergt het linker paneel en de onderbalk automatisch als je het scherm een instelbare tijd niet aanraakt, en toont ze weer zodra je de rand van de kaart aanraakt.

AvNav kan zelf alleen de knoppenbalk rechts automatisch verbergen (Display Settings → Buttons → "auto hide buttons on NavPage"). Die instelling blijft gewoon bruikbaar; samen geven ze een bijna volledig vrije kaart.

De plugin werkt op AvNav release 20261102 en nieuwer. Hij is getest in een browser met de actuele AvNav-viewer en nog niet op Android. Raspberry Pi, Linux en Windows zouden moeten werken (alleen JavaScript, geen Python), maar zijn niet getest.

## Bestanden

| Bestand | Waarvoor |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.0.1.zip` | De plugin. Deze upload je in AvNav. Te downloaden bij [Releases](../../../releases). |

In de zip zit één map, `autohide-nav-widget-panels`, met `plugin.mjs` (de code), `plugin.css` (het verbergen en de aanraakstroken), `plugin.json` (versie en omschrijving), `icon.svg` en `LICENSE`. Je hoeft de zip niet uit te pakken.

De plugin heet in AvNav `user-autohide-nav-widget-panels`. Er is geen widget: de plugin start vanzelf als AvNav laadt.

## Installeren

1. Hoofdmenu → **Plugins** → **Upload** → kies de zip.
2. AvNav herladen, of de app afsluiten en opnieuw starten.
3. Ga naar de kaartpagina. Na 30 seconden zonder aanraking verdwijnen de venstertjes.

Bijwerken gaat net zo: nieuwe zip uploaden over de oude heen. Je instellingen blijven bewaard.

Verwijderen: hoofdmenu → **Plugins** → `user-autohide-nav-widget-panels` → verwijderen. Tijdelijk uitzetten kan ook op die pagina (disable), of met de schakelaar in Tools.

## Hoe het werkt

### Verbergen

- Een timer loopt vanaf de laatste aanraking van het scherm (tik, vegen, slepen, zoomen, of muis en toetsenbord op een computer).
- Is de ingestelde tijd voorbij, dan vervagen het linker paneel en de onderbalk in ongeveer 0,3 seconde en verdwijnen ze.
- Verdwijnt de onderbalk, dan wordt de kaart groter. In de modus "map float" komt het stuk kaart eronder vrij. Het linker paneel ligt altijd over de kaart, dus daar komt de kaart eronder vrij.
- Er wordt niets verborgen als de layout in bewerkmodus staat, als er een dialoog open is, of als je op een andere pagina bent dan de kaartpagina.
- Widgets op de kaart zelf (zoals de schaalbalk), de knoppenbalk rechts, alarmen en dialogen worden niet verborgen.

### Weer tonen

- Standaard: tik in de rand van de kaart, links of onder. Daar ligt een onzichtbare aanraakstrook van 40 pixels breed. Die tik gaat niet door naar de kaart: de kaart verschuift niet en er gaat geen boei- of positie-info open.
- Met de instelling "any tap on the map" toont elke tik op de kaart de panelen; die eerste tik doet verder niets.
- Zijn de panelen weer zichtbaar, dan werkt een tik op een venstertje zoals altijd. Wie nu op een venstertje tikt om naar de instrumentpanelen te gaan, tikt dus eerst in de rand om de venstertjes te tonen en dan op het venstertje.

### Timer tijdens het kijken

- Zolang de panelen zichtbaar zijn, start elke aanraking de timer opnieuw, ook schuiven en zoomen op de kaart.
- Zijn ze al verborgen, dan blijven ze verborgen bij schuiven en zoomen. Alleen een tik in de rand toont ze weer.

### Aan en uit via Tools

Op de kaartpagina: knop **Tools** → **Auto hide navigation panels**. De regel licht op als het automatisch verbergen aan staat. Een tik zet het aan of uit; AvNav toont kort een melding. Zet je het uit, dan verschijnen de panelen direct.

AvNav biedt plugins geen officiële manier om iets aan dit menu toe te voegen. De plugin voegt de regel zelf toe op het moment dat het menu opent. Na een toekomstige AvNav-update kan de regel daardoor wegvallen. De rest van de plugin blijft dan werken; aan en uit kan dan via de instellingen of via de knop "Widgets".

### Knop op de kaartpagina

Zet je in de instellingen "Button on map page" aan, dan komt er een knop **Widgets** in de knoppenbalk rechts. Die verbergt of toont de panelen direct, los van de timer.

## Instellingen

Hoofdmenu → **User Apps** → **Autohide nav widget panels**. Bij elke instelling geeft het vraagteken een korte uitleg. Met **Ok** sla je op, met **Cancel** gooi je de wijzigingen weg. De instellingen worden op het apparaat zelf bewaard: een tablet en een telefoon kunnen elk hun eigen instellingen hebben.

| Instelling | Standaard | Betekenis |
| --- | --- | --- |
| Auto hide navigation panels | aan | Automatisch verbergen aan of uit. Dezelfde schakelaar als in Tools. |
| Hide after (mm:ss) | 00:30 | Tijd zonder aanraking tot de panelen verdwijnen, bijvoorbeeld 00:30 of 02:00 (maximaal 99:59). 00:00 zet het verbergen uit. |
| Hide left panel | aan | Het linker widgetpaneel meenemen. |
| Hide bottom panel | aan | De onderste widgetbalk meenemen. |
| Show again on | tap in the edge area | Tik in de rand, of elke tik op de kaart (any tap on the map). |
| Edge area width (px) | 40 | Breedte van de onzichtbare aanraakstrook. Alleen zichtbaar bij "tap in the edge area". |
| Button on map page | uit | Extra knop "Widgets" in de knoppenbalk. |
| Fade | aan | Korte vervaging bij verbergen en tonen, of direct wisselen. |

## Samen met de schaalbalk

De [schaalbalk-plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) met positie "auto" zoekt zelf de vrije hoek linksonder, naast het linker paneel en boven de onderbalk. Verborgen panelen telt hij niet mee. Verdwijnen de venstertjes, dan schuift de balk vanzelf naar de echte hoek linksonder; komen ze terug, dan schuift hij weer mee. Aan de schaalbalk hoef je niets in te stellen.

In de hoek ligt de aanraakstrook over de schaalbalk heen. Een tik op de balk toont dan de venstertjes. De balk zelf doet niets bij een tik, dus er gaat niets verloren.

## Problemen oplossen

| Wat je ziet | Oplossing |
| --- | --- |
| Panelen verdwijnen nooit | Controleer Tools → Auto hide navigation panels (moet oplichten) en Hide after (niet 00:00). Staat de layout in bewerkmodus of is er een dialoog open, dan wordt niets verborgen. |
| Regel ontbreekt in Tools | Controleer op de Plugins-pagina of `user-autohide-nav-widget-panels` actief is en herlaad AvNav. Ontbreekt hij na een AvNav-update, gebruik dan de instellingen of de knop "Widgets". |
| Instellingen niet te vinden | Hoofdmenu → User Apps uitklappen. Staat er niets, dan is de plugin niet geladen: herlaad AvNav. |
| Tik in de rand doet niets | Maak Edge area width groter, of kies Show again on: any tap on the map. |
| Kaart reageert op de eerste tik | Je tikte buiten de rand. Tik dichter bij de linker- of onderkant, of kies "any tap on the map". |
| Knoppen rechts blijven staan | Die verbergt AvNav zelf: Display Settings → Buttons → auto hide buttons on NavPage. |

## Licentie

MIT, © 2026 teesix. Zie [LICENSE](../LICENSE).
