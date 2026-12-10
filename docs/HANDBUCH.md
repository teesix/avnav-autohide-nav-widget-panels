# Handbuch autohide-nav-widget-panels für AvNav

Version 1.0.1 · 9. Dezember 2026

Andere Sprachen: [English](MANUAL.md) · [Nederlands](HANDLEIDING.md)

## Einführung

Auf der Kartenseite von AvNav stehen links und unten weiße Kästchen (Widgets) mit Daten wie Position, Zoom, Wind, Tiefe, Route, Zeit, Kurs und Geschwindigkeit. Sie verdecken einen großen Teil der Karte. Dieses Plugin blendet das linke Panel und die untere Leiste automatisch aus, wenn du den Bildschirm eine einstellbare Zeit lang nicht berührt hast, und zeigt sie wieder an, sobald du den Rand der Karte berührst.

AvNav selbst kann nur die Buttonleiste rechts automatisch ausblenden (Display Settings → Buttons → "auto hide buttons on NavPage"). Diese Einstellung lässt sich weiterhin nutzen; zusammen ergeben sie eine fast völlig freie Karte.

Das Plugin funktioniert mit AvNav Release 20261102 und neuer. Es wurde in einem Browser mit dem aktuellen AvNav-Viewer getestet, noch nicht auf Android. Raspberry Pi, Linux und Windows sollten funktionieren (nur JavaScript, kein Python), wurden aber nicht getestet. Die Installation ist auf allen Plattformen gleich, siehe [Installation je Plattform](#installation-je-plattform).

## Dateien

| Datei | Wofür |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.0.1.zip` | Das Plugin. Diese Datei lädst du in AvNav hoch. Download unter [Releases](../../../releases). |

Die Zip-Datei enthält einen Ordner, `autohide-nav-widget-panels`, mit `plugin.mjs` (der Code), `plugin.css` (das Ausblenden und die Berührungsstreifen), `plugin.json` (Version und Beschreibung), `icon.svg` und `LICENSE`. Du musst die Zip-Datei nicht entpacken.

In AvNav heißt das Plugin `user-autohide-nav-widget-panels`. Es gibt kein Widget: Das Plugin startet von selbst, wenn AvNav lädt.

## Installation

1. Hauptmenü → **Plugins** → **Upload** → Zip-Datei wählen.
2. AvNav neu laden: in der Android-App die App schließen und neu starten, im Browser (Pi, Linux, Windows) die Seite neu laden.
3. Zur Kartenseite gehen. Nach 30 Sekunden ohne Berührung verschwinden die Panels.

Aktualisieren geht genauso: neue Zip-Datei über die alte hochladen. Deine Einstellungen bleiben erhalten.

Entfernen: Hauptmenü → **Plugins** → `user-autohide-nav-widget-panels` → löschen. Vorübergehend ausschalten geht auch auf dieser Seite (disable) oder mit dem Schalter unter Tools.

## Installation je Plattform

**Die Installation ist auf jeder Plattform gleich:** Hauptmenü → **Plugins** → **Upload** → Zip auswählen. Es gibt ein Zip für alle Plattformen, weil das Plugin nur JavaScript enthält (kein Python). Es ist kein Widget und keine Layout-Änderung nötig: Nach dem Neuladen funktioniert das Plugin sofort. Es gibt nur zwei Unterschiede: von welchem Gerät du hochlädst und wie du AvNav danach neu lädst.

| Plattform | Wo du hochlädst | Neu laden nach dem Hochladen | Ordner, in den AvNav das Plugin legt | Getestet |
| --- | --- | --- | --- | --- |
| Android (AvNav-App) | In der App selbst. Leg das Zip zuerst auf das Telefon oder Tablet, zum Beispiel in Downloads. | App beenden und neu starten | Arbeitsverzeichnis der App, Unterordner `plugins`. Bei Internal Storage (Standard) kommt ein Dateimanager nicht heran. Bei External Storage: `Android/data/de.wellenvogel.avnav.main/files/plugins` | nein |
| Raspberry Pi mit AvNav-Image | In einem Browser auf einem Gerät, das mit dem Pi verbunden ist, zum Beispiel `http://<IP-des-Pi>:8080`, oder in Firefox auf dem Bildschirm des Pi. Das Zip muss auf dem Gerät liegen, auf dem dieser Browser läuft. | Seite neu laden | `/home/pi/avnav/data/plugins` | nein |
| Raspberry Pi mit OpenPlotter | Ebenso: Browser zum Pi, Standardport 8080 | Seite neu laden | AvNav-Datenverzeichnis (der Ordner mit `avnav_server.xml`), Unterordner `plugins` | nein |
| Linux (Paket, `avnavservice`) | Browser auf demselben Computer (`http://localhost:8080`) oder auf einem anderen Gerät im Netzwerk | Seite neu laden | `~/avnav/plugins` | nein |
| Windows (`avnavservice`) | Browser; das AvNav-Symbol im Infobereich → **Open** öffnet ihn | Seite neu laden | `C:\Users\<Name>\AvNav\plugins` (der Ordner AvNav in deinem Benutzerprofil) | nein |

**Und „AvNav im Browser“?** Das ist keine eigene Plattform. Ein Browser zeigt immer das AvNav eines Servers: eines Raspberry Pi, eines Linux- oder Windows-Computers. Du installierst das Plugin einmal auf diesem Server, und jeder Browser, der damit verbunden ist, bekommt es automatisch: Telefon, Tablet, Laptop oder der Bildschirm an Bord. Pro Gerät ist nichts zu installieren.

- **Einstellungen gelten je Gerät.** Sie werden in der App oder im Browser des Geräts selbst gespeichert (Local Storage), nicht auf dem Server. Ein Telefon und ein Tablet am selben Pi können also eigene Einstellungen haben. Wechselst du den Browser, beginnst du wieder mit den Standardwerten.
- **Getestet** wurde das Plugin bisher nur in einem Browser mit dem aktuellen AvNav-Viewer, noch auf keiner der Plattformen in der Tabelle oben.
- **Manuelle Installation** (Pi, Linux, Windows oder Android mit External Storage) geht auch: Entpack das Zip in den obigen Ordner `plugins`, sodass `plugins/autohide-nav-widget-panels/plugin.mjs` entsteht, und starte AvNav neu. Das Hochladen über Plugins → Upload ist einfacher und bewirkt dasselbe.
- **Debian-Pakete** (System-Plugins) sind nicht nötig. Sie sind für Plugins mit Python-Code gedacht.

Quelle: die AvNav-Dokumentation zu [Plugins](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/special/plugins.md), [Android](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/android.md), [Raspberry Pi](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/raspberry.md), [Linux](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/linux.md) und [Windows](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/windows.md). Fällt dir auf einer Plattform etwas auf? Melde es bitte über [Issues](../../../issues).

## So funktioniert es

### Ausblenden

- Ein Timer läuft ab der letzten Berührung des Bildschirms (Tippen, Wischen, Ziehen, Zoomen oder Maus und Tastatur am Computer).
- Ist die eingestellte Zeit abgelaufen, blenden das linke Panel und die untere Leiste in etwa 0,3 Sekunden aus und verschwinden.
- Verschwindet die untere Leiste, wird die Karte größer. Im Modus "map float" wird der Kartenteil darunter sichtbar. Das linke Panel liegt immer über der Karte, dort wird also die Karte darunter sichtbar.
- Nichts wird ausgeblendet, solange das Layout im Bearbeitungsmodus ist, ein Dialog offen ist oder du auf einer anderen Seite als der Kartenseite bist.
- Widgets auf der Karte selbst (wie der Maßstabsbalken), die Buttonleiste rechts, Alarme und Dialoge werden nicht ausgeblendet.

### Wieder anzeigen

- Standard: Tippe auf den Rand der Karte, links oder unten. Dort liegt ein unsichtbarer Berührungsstreifen von 40 Pixeln Breite. Dieses Tippen erreicht die Karte nicht: Die Karte verschiebt sich nicht und es öffnet sich keine Tonnen- oder Positionsinfo.
- Mit der Einstellung "any tap on the map" zeigt jedes Tippen auf die Karte die Panels an; dieses erste Tippen bewirkt sonst nichts.
- Sind die Panels wieder sichtbar, funktioniert ein Tippen auf ein Widget wie gewohnt. Wer normalerweise auf ein Widget tippt, um zu den Instrumentenseiten zu wechseln, tippt also zuerst auf den Rand, um die Widgets anzuzeigen, und dann auf das Widget.

### Timer beim Umsehen

- Solange die Panels sichtbar sind, startet jede Berührung den Timer neu, auch Verschieben und Zoomen der Karte.
- Sind sie bereits ausgeblendet, bleiben sie beim Verschieben und Zoomen ausgeblendet. Nur ein Tippen auf den Rand zeigt sie wieder an.

### Ein und aus über Tools

Auf der Kartenseite: Button **Tools** → **Auto hide navigation panels**. Der Eintrag ist hervorgehoben, wenn das automatische Ausblenden eingeschaltet ist. Ein Tippen schaltet es ein oder aus; AvNav zeigt kurz eine Meldung. Schaltest du es aus, erscheinen die Panels sofort.

AvNav bietet Plugins keinen offiziellen Weg, diesem Menü etwas hinzuzufügen. Das Plugin fügt den Eintrag selbst hinzu, sobald das Menü geöffnet wird. Nach einem künftigen AvNav-Update kann der Eintrag deshalb wegfallen. Der Rest des Plugins funktioniert dann weiter; ein- und ausschalten geht dann über die Einstellungen oder den Button "Widgets".

### Button auf der Kartenseite

Schaltest du in den Einstellungen "Button on map page" ein, erscheint ein Button **Widgets** in der Buttonleiste rechts. Er blendet die Panels sofort aus oder ein, unabhängig vom Timer.

## Einstellungen

Hauptmenü → **User Apps** → **Autohide nav widget panels**. Das Fragezeichen neben jeder Einstellung gibt eine kurze Erklärung. Mit **Ok** speicherst du, mit **Cancel** verwirfst du die Änderungen. Die Einstellungen werden auf dem Gerät selbst gespeichert: Ein Tablet und ein Telefon können jeweils eigene Einstellungen haben.

| Einstellung | Standard | Bedeutung |
| --- | --- | --- |
| Auto hide navigation panels | an | Automatisches Ausblenden ein oder aus. Derselbe Schalter wie unter Tools. |
| Hide after (mm:ss) | 00:30 | Zeit ohne Berührung, bis die Panels verschwinden, zum Beispiel 00:30 oder 02:00 (höchstens 99:59). 00:00 schaltet das Ausblenden aus. |
| Hide left panel | an | Das linke Widget-Panel einbeziehen. |
| Hide bottom panel | an | Die untere Widget-Leiste einbeziehen. |
| Show again on | tap in the edge area | Tippen auf den Rand, oder jedes Tippen auf die Karte (any tap on the map). |
| Edge area width (px) | 40 | Breite des unsichtbaren Berührungsstreifens. Nur sichtbar bei "tap in the edge area". |
| Button on map page | aus | Zusätzlicher Button "Widgets" in der Buttonleiste. |
| Fade | an | Kurzes Überblenden beim Aus- und Einblenden, oder sofort wechseln. |

## Zusammen mit dem Maßstabsbalken

Das [Maßstabsbalken-Plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) mit Position "auto" sucht selbst die freie Ecke unten links, neben dem linken Panel und über der unteren Leiste. Ausgeblendete Panels berücksichtigt es nicht. Verschwinden die Panels, rückt der Balken von selbst in die echte Ecke unten links; kommen sie zurück, rückt er wieder mit. Am Maßstabsbalken musst du nichts einstellen.

In der Ecke liegt der Berührungsstreifen über dem Maßstabsbalken. Ein Tippen auf den Balken zeigt dann die Panels an. Der Balken selbst reagiert nicht auf Tippen, es geht also nichts verloren.

## Probleme lösen

| Was du siehst | Lösung |
| --- | --- |
| Panels verschwinden nie | Prüfe Tools → Auto hide navigation panels (muss hervorgehoben sein) und Hide after (nicht 00:00). Im Layout-Bearbeitungsmodus oder bei offenem Dialog wird nichts ausgeblendet. |
| Eintrag fehlt unter Tools | Prüfe auf der Plugins-Seite, ob `user-autohide-nav-widget-panels` aktiv ist, und lade AvNav neu. Fehlt er nach einem AvNav-Update, nutze die Einstellungen oder den Button "Widgets". |
| Einstellungen nicht zu finden | Hauptmenü → User Apps aufklappen. Steht dort nichts, ist das Plugin nicht geladen: AvNav neu laden. |
| Tippen auf den Rand bewirkt nichts | Edge area width vergrößern oder Show again on: any tap on the map wählen. |
| Die Karte reagiert auf das erste Tippen | Du hast außerhalb des Randes getippt. Tippe näher am linken oder unteren Rand, oder wähle "any tap on the map". |
| Buttons rechts bleiben stehen | Die blendet AvNav selbst aus: Display Settings → Buttons → auto hide buttons on NavPage. |

## Lizenz

MIT, © 2026 teesix. Siehe [LICENSE](../LICENSE).
