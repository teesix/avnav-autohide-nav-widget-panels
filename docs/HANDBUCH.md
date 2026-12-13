# Handbuch zu autohide-nav-widget-panels für AvNav

Plugin-Version 1.1.0 · Handbuch v0.8 · 13. Dezember 2026

Dieses Handbuch gibt es auch auf Niederländisch (Nederlands) und Englisch (English). Alle Sprachversionen stehen im [docs-Ordner](https://github.com/teesix/avnav-autohide-nav-widget-panels/tree/main/docs).

Die Bezeichnungen der AvNav-Oberfläche sind auf Englisch, so wie sie in der App erscheinen.

## Einleitung

Auf dem Navigationsbildschirm von AvNav stehen links und unten weiße Fensterchen (Widgets) mit Daten wie Position, Zoom, Wind, Tiefe, Route, Zeit, Kurs und Geschwindigkeit. Sie verdecken einen großen Teil der Karte. Dieses Plugin blendet das linke Panel und die untere Leiste automatisch aus, wenn Sie den Bildschirm eine einstellbare Zeit nicht berühren, und zeigt sie wieder, wenn Sie den Finger kurz dort halten, wo sie standen.

AvNav selbst kann nur die Tastenleiste rechts automatisch ausblenden (Display Settings → Buttons → „auto hide buttons on NavPage“). Diese Einstellung bleibt nutzbar; zusammen ergeben sie eine fast völlig freie Karte.

Das Plugin funktioniert mit AvNav Release 20261102 und neuer. Es wurde unter Android (Tablet) und in einem Browser mit dem aktuellen AvNav-Viewer getestet. Raspberry Pi, Linux und Windows sollten funktionieren (nur JavaScript, kein Python), wurden aber nicht getestet. Die Installation ist auf allen Plattformen gleich, siehe **Installation je Plattform**.

## Dateien

| Datei | Zweck |
| --- | --- |
| `avnav-autohide-nav-widget-panels-1.1.0.zip` | Das Plugin. Diese Datei laden Sie in AvNav hoch. Sie laden sie von der [Releases-Seite](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases) herunter, unter der Überschrift **Assets**. |

Das Zip enthält einen Ordner, `autohide-nav-widget-panels`, mit `plugin.mjs` (dem Code), `plugin.css` (dem Ausblenden), `plugin.json` (Version und Beschreibung), `icon.svg` und `LICENSE`. Entpacken Sie es nicht! Achten Sie auch darauf, dass Ihre Dateimanager-App es nicht entpackt.

In AvNav heißt das Plugin `user-autohide-nav-widget-panels`. Es gibt kein Widget: Das Plugin startet von selbst, wenn AvNav lädt.

## Schnellinstallation

Für alle, die AvNav schon kennen. Alle Schritte sind enthalten, ohne Erklärung. Wenn Sie wissen möchten, was Sie tun und warum, verwenden Sie die **Ausführliche Installation mit Erklärung** unten.

1. Laden Sie `avnav-autohide-nav-widget-panels-1.1.0.zip` (oder die neuere Version) von der [Releases-Seite](https://github.com/teesix/avnav-autohide-nav-widget-panels/releases) (unter **Assets**) auf das Gerät herunter, mit dem Sie AvNav verwenden. Entpacken Sie es nicht! Achten Sie auch darauf, dass Ihre Dateimanager-App es nicht entpackt.
2. **Menu** → **Plugins** → **Upload** → Zip auswählen. Erscheint oben rechts ein Symbol einer Datei mit geschweiften Klammern { }, tippen Sie darauf und bestätigen „Reload?“ mit **Ok**.
3. Gehen Sie zum Navigationsbildschirm und berühren Sie den Bildschirm 30 Sekunden lang nicht. Die Panels links und unten verschwinden. Halten Sie den Finger eine halbe Sekunde still dort, wo sie standen, um sie zurückzuholen.
4. Optional: Einstellungen über **Menu** → **User Apps** → Taste **Panels** (Autohide nav widget panels).

Sie müssen an Ihrem Layout nichts ändern. Dieses Plugin hat kein Widget.

## Ausführliche Installation mit Erklärung

Diese Erklärung ist für alle, die noch nie ein Plugin in AvNav installiert haben. Bei jedem Schritt steht, was Sie sehen und warum Sie es tun. Die Bilder wurden auf einem Android-Tablet aufgenommen; auf einem Telefon oder im Browser sehen die Bildschirme gleich aus, nur anders angeordnet. Rechnen Sie mit 5 Minuten.

Kommen Sie nicht weiter? Kein Problem. Bitten Sie einen KI-Assistenten um Hilfe; Gemini und die kostenlosen Versionen von ChatGPT und Claude können das gut. Sie können auch eine Frage stellen, siehe **Fragen und Rückmeldungen** unten.

### Vorab: vier Begriffe

- **Navigationsbildschirm.** Der Hauptbildschirm mit der Karte, mit dem AvNav startet. Im AvNav-Menü heißt er **Navigation**, in der englischen AvNav-Dokumentation „Navigation page“.
- **Menu.** Die Taste **Menu** oben rechts auf dem Navigationsbildschirm, in der Tastenleiste, öffnet ein ausklappbares Menü mit unter anderem **User Apps**, **Display Settings** und **Plugins**.
- **Tastenleiste.** Die Spalte mit Tasten am rechten Bildschirmrand. Welche Tasten darin stehen, ist je Seite verschieden.
- **Panels und Widgets.** Auf dem Navigationsbildschirm gibt es links ein Panel und unten eine Leiste mit weißen Fensterchen (Widgets), zum Beispiel Position, Kurs, Geschwindigkeit und Zeit. Dieses Plugin blendet diese beiden Panels vorübergehend aus, damit Sie mehr Karte sehen.

Anders als bei manchen anderen Plugins, zum Beispiel dem Maßstabsleisten-Plugin (das Sie als Widget zu einem Layout hinzufügen), müssen Sie bei diesem Plugin **nichts an Ihrem Layout** tun. Das Plugin funktioniert mit jedem Layout, auch mit den Layouts von AvNav selbst (`system.default` usw.). Sie müssen die Seite Layouts also nicht öffnen.

### Schritt 1: das Zip auf Ihr Gerät holen

AvNav installiert ein Plugin aus einer Zip-Datei. Diese Datei muss auf dem Gerät liegen, mit dem Sie AvNav verwenden.

1. Öffnen Sie auf diesem Gerät die Releases-Seite dieses Plugins:
   https://github.com/teesix/avnav-autohide-nav-widget-panels/releases
2. Schauen Sie bei der obersten Version auf der Seite (das ist die neueste) unter der Überschrift **Assets** und tippen Sie auf `avnav-autohide-nav-widget-panels-1.1.0.zip` (oder die neuere Version).

   ![Releases-Seite mit dem Zip unter Assets](plaatjes/A00a-releases-assets.png)

3. Der Browser fragt, wo die Datei gespeichert werden soll. Lassen Sie **Downloads** ausgewählt und tippen Sie auf **Download**.

   ![Herunterladen nach Downloads](plaatjes/A00b-downloaden.png)

4. Entpacken Sie es nicht! AvNav möchte das Zip selbst. Achten Sie auch darauf, dass Ihre Dateimanager-App es nicht entpackt.

**Laden Sie das Zip am besten direkt auf dem Gerät selbst von GitHub herunter**, wie oben. Das funktioniert unter Android problemlos: Das Zip landet unverändert in Downloads.

**Vorsicht bei anderen Wegen.** Schicken Sie das Zip zum Beispiel per E-Mail an Ihr Tablet, kann Android oder die Mail-App es entpacken, sobald Sie den Anhang öffnen. Auch Files by Google entpackt das Zip, wenn Sie es antippen und **Extract** wählen; ist das Kästchen **Delete ZIP file** angehakt, ist das Zip danach weg. Dann bleibt nur ein Ordner übrig, mit dem AvNav nichts anfangen kann.

- Tippen Sie das Zip in der Dateimanager-App also nicht an. Beim Hochladen in Schritt 2 wählen Sie es direkt aus AvNav heraus.
- Wurde das Zip trotzdem entpackt oder ist es verschwunden? Laden Sie es erneut von der Releases-Seite herunter.
- Entpackt Ihre Dateimanager-App das Zip immer wieder? Installieren Sie eine andere, zum Beispiel *Material Files* (kostenlos, ohne Werbung, im Play Store). Sie entpackt nichts, solange Sie nicht darum bitten.

Verwenden Sie AvNav auf einem Raspberry Pi, unter Linux oder Windows über einen Browser? Dann laden Sie das Zip auf dem Gerät herunter, auf dem dieser Browser läuft, nicht auf dem Pi selbst. Siehe unten bei **Installation je Plattform**.

### Schritt 2: das Plugin hochladen

1. Tippen Sie auf dem Navigationsbildschirm oben rechts auf **Menu**.

   ![Navigationsbildschirm mit der Taste Menu oben rechts](plaatjes/S01a-kaart-menu-knop.jpg)

2. Das Menü klappt auf. Tippen Sie auf **Plugins**.

   ![Menü mit Plugins unten](plaatjes/S01b-menu-plugins.jpg)

3. Sie sehen die Liste der Plugins, die bereits installiert sind. Tippen Sie in der Tastenleiste auf **Upload**.

   ![Plugins-Seite mit der Taste Upload](plaatjes/A00d-plugins-upload.png)

4. Das Fenster zur Dateiauswahl öffnet sich. Gehen Sie zu **Downloads** und tippen Sie auf `avnav-autohide-nav-widget-panels-1.1.0.zip` (oder die neuere Version).

   ![Datei in Downloads auswählen](plaatjes/A00c-bestand-kiezen.png)

5. Nach einigen Sekunden steht `user-autohide-nav-widget-panels` in der Liste, mit einem grünen Punkt und **running**. Das Präfix `user-` zeigt, dass Sie das Plugin selbst hinzugefügt haben und dass es kein Standardbestandteil von AvNav ist.

   ![Plugins-Seite mit user-autohide-nav-widget-panels running](plaatjes/A01-plugin-running.png)

### Schritt 3: neu laden, wenn AvNav darum bittet

AvNav lädt das Plugin direkt nach dem Hochladen. Manchmal erscheint oben rechts in der Titelleiste ein kleines Symbol einer Datei mit geschweiften Klammern { } (das „Neuladen-Symbol“). Es sieht ungefähr so aus:

![Neuladen-Symbol](plaatjes/icoon-herladen.png)

Damit zeigt AvNav an, dass sich Plugin-Code geändert hat und dass ein Neuladen sinnvoll ist. Tippen Sie darauf. AvNav fragt „Reload?“; tippen Sie auf **Ok**. Sehen Sie kein Symbol und verschwinden die Panels in Schritt 4 nicht, starten Sie die App neu (Android) oder laden Sie die Seite neu (Browser).

### Schritt 4: prüfen, ob es funktioniert

1. Gehen Sie zurück zum Navigationsbildschirm.
2. Sie sehen das Panel links und die Leiste unten.

   ![Navigationsbildschirm mit sichtbaren Panels](plaatjes/A10-panelen-zichtbaar.jpg)

3. Berühren Sie den Bildschirm 30 Sekunden lang nicht. Das Panel links und die Leiste unten verblassen und verschwinden. Ein größerer Teil der Karte ist sichtbar.

   ![Navigationsbildschirm mit ausgeblendeten Panels; die Pfeile zeigen dorthin, wo die Panels standen](plaatjes/A11-panelen-verborgen.jpg)

4. Halten Sie den Finger eine halbe Sekunde still dort, wo ein Panel stand, zum Beispiel dort, wohin die Pfeile zeigen. Die Panels kommen zurück. Dieses lange Drücken verschiebt die Karte nicht und öffnet keine Objektinfo. Ein kurzes Tippen an dieser Stelle wirkt wie gewohnt auf die Karte, zum Beispiel für die Objektinfo.

   ![Die Panels sind zurück](plaatjes/A12-panelen-terug.jpg)

Verschwindet nichts? Dann schauen Sie unten bei **Fehlerbehebung**.

### Schritt 5: ein- und ausschalten über Tools

Auf dem Navigationsbildschirm können Sie das automatische Ausblenden schnell ein- und ausschalten.

1. Tippen Sie in der Tastenleiste auf **Tools** **(1)**.
2. Das Fenster **Navigation tools** öffnet sich. Darin steht die Zeile **Auto hide navigation panels** **(2)**. Die Zeile ist hervorgehoben, wenn das Ausblenden eingeschaltet ist.

   ![Fenster Navigation tools mit der Zeile Auto hide navigation panels](plaatjes/A02-navigation-tools.jpg)

3. Tippen Sie auf die Zeile, um es ein- oder auszuschalten. AvNav zeigt eine Meldung.

### Schritt 6: Einstellungen anpassen (optional)

Die Standardwerte passen vorerst. Möchten Sie zum Beispiel eine andere Zeit als 30 Sekunden:

1. Tippen Sie auf **Menu** und wählen Sie **User Apps**.

   ![Menü mit User Apps](plaatjes/A03a-menu-user-apps.jpg)

2. Die Seite User Apps öffnet sich mit dem Text „No user app selected“. Das ist normal. Tippen Sie in der Tastenleiste auf **Panels** (Autohide nav widget panels).

   ![User Apps mit der Taste Panels](plaatjes/A03b-user-apps-panels.png)

3. Passen Sie die Einstellungen an. Bei jeder Einstellung gibt das Fragezeichen eine Erklärung. Was die Einstellungen bewirken, steht im Kapitel **Einstellungen**.

   ![Das Einstellungsfenster mit Ok](plaatjes/A04-instellingen-ok.png)

4. Tippen Sie auf **Ok**, um zu speichern, oder auf **Cancel**, um nichts zu ändern.

Die Einstellungen werden auf dem Gerät selbst gespeichert: im Browser oder in der AvNav-App unter Android. Sie gehen nicht über den Server. Verwenden Sie ein Telefon und ein Tablet, stellen Sie sie auf jedem Gerät getrennt ein.

### Aktualisieren und entfernen

- **Aktualisieren:** Laden Sie das neue Zip herunter und laden Sie es auf dieselbe Weise hoch. AvNav meldet „plugin … already exists“ und fragt „Update the existing plugin?“; tippen Sie auf **Ok**. Ihre Einstellungen bleiben erhalten. Prüfen Sie die Versionsangabe, indem Sie auf der Seite Plugins `user-autohide-nav-widget-panels` antippen.
- **Vorübergehend ausschalten:** über Tools (Schritt 5) oder auf der Seite Plugins: `user-autohide-nav-widget-panels` antippen → **Config** und deaktivieren.
- **Entfernen:** **Menu** → **Plugins** → `user-autohide-nav-widget-panels` antippen → **Delete**. Laden Sie AvNav danach neu.

## Installation je Plattform

**Die Installation ist auf jeder Plattform gleich:** **Menu** → **Plugins** → **Upload** → Zip auswählen. Es gibt ein Zip für alle Plattformen, weil das Plugin nur JavaScript enthält (kein Python). Es ist kein Widget und kein Layout nötig. Der einzige Unterschied ist, von welchem Gerät Sie hochladen.

| Plattform | Wo Sie hochladen | Neu laden, wenn AvNav darum bittet | Ordner, in den AvNav das Plugin legt | Getestet |
| --- | --- | --- | --- | --- |
| Android (AvNav-App) | In der App selbst. Legen Sie das Zip zuerst auf das Telefon oder Tablet, zum Beispiel in Downloads. | App beenden und neu starten | Arbeitsverzeichnis der App, Unterordner `plugins`. Bei Internal Storage (Standard) kommt ein Dateimanager nicht heran. Bei External Storage: `Android/data/de.wellenvogel.avnav.main/files/plugins` | ja |
| Raspberry Pi mit AvNav-Image | In einem Browser auf einem Gerät, das mit dem Pi verbunden ist, zum Beispiel `http://<IP-des-Pi>:8080`, oder in Firefox auf dem Bildschirm des Pi. Das Zip muss auf dem Gerät liegen, auf dem dieser Browser läuft. | Seite neu laden | `/home/pi/avnav/data/plugins` | nein |
| Raspberry Pi mit OpenPlotter | Ebenso: Browser zum Pi, Standardport 8080 | Seite neu laden | AvNav-Datenverzeichnis (der Ordner mit `avnav_server.xml`), Unterordner `plugins` | nein |
| Linux (Paket, `avnavservice`) | Browser auf demselben Computer (`http://localhost:8080`) oder auf einem anderen Gerät im Netzwerk | Seite neu laden | `~/avnav/plugins` | nein |
| Windows (`avnavservice`) | Browser; das AvNav-Symbol im Infobereich → **Open** öffnet ihn | Seite neu laden | `C:\Users\<Name>\AvNav\plugins` (der Ordner AvNav in Ihrem Benutzerprofil) | nein |

**Und „AvNav im Browser“?** Das ist keine eigene Plattform. Ein Browser zeigt immer das AvNav eines Servers: eines Raspberry Pi, eines Linux- oder Windows-Computers. Sie installieren das Plugin einmal auf diesem Server, und danach bekommt es jeder Browser, der mit dem Server verbunden ist, automatisch: Telefon, Tablet, Laptop oder der Bildschirm an Bord. Pro Gerät ist nichts zu installieren.

- **Einstellungen gelten je Gerät.** Sie werden in der App oder im Browser des Geräts selbst gespeichert (Local Storage), nicht auf dem Server. Ein Telefon und ein Tablet am selben Pi können also jeweils eigene Einstellungen haben. Wechseln Sie den Browser, beginnen Sie wieder mit den Standardwerten.
- **Getestet** wurde das Plugin unter Android (Tablet) und in einem Browser mit dem aktuellen AvNav-Viewer.
- **Manuelle Installation** (Pi, Linux, Windows oder Android mit External Storage) geht auch: Entpacken Sie das Zip in den obigen Ordner `plugins`, sodass `plugins/autohide-nav-widget-panels/plugin.mjs` entsteht, und starten Sie AvNav neu. Das Hochladen über Plugins → Upload ist einfacher und bewirkt dasselbe.
- **Debian-Pakete** (System-Plugins) sind nicht nötig. Sie sind für Plugins mit Python-Code gedacht.

Quelle: die AvNav-Dokumentation zu [Plugins](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/special/plugins.md), [Android](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/android.md), [Raspberry Pi](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/raspberry.md), [Linux](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/linux.md) und [Windows](https://github.com/wellenvogel/avnav/blob/master/newDoc/docs/en/installation/windows.md). Fällt Ihnen auf einer Plattform etwas auf? Melden Sie es, siehe **Fragen und Rückmeldungen**.

## So funktioniert es

### Ausblenden

- Ein Timer läuft ab der letzten Berührung des Bildschirms (Tippen, Wischen, Ziehen, Zoomen oder Maus und Tastatur an einem Computer).
- Ist die eingestellte Zeit vorbei, verblassen das linke Panel und die untere Leiste in etwa 0,3 Sekunden und verschwinden.
- Verschwindet die untere Leiste, wird die Karte größer. Ist die Einstellung „float map behind buttons“ eingeschaltet (Display Settings → Map), wird das Stück Karte darunter frei. Das linke Panel liegt immer über der Karte, dort wird die Karte darunter also frei.
- Es wird nichts ausgeblendet, wenn das Layout im Bearbeitungsmodus ist, wenn ein Dialog offen ist oder wenn Sie auf einer anderen Seite als dem Navigationsbildschirm sind.
- Widgets auf der Karte selbst (wie die Maßstabsleiste), die Tastenleiste rechts, Alarme und Dialoge werden nicht ausgeblendet.

### Wieder einblenden

- Standard: Drücken Sie lange (eine halbe Sekunde, Finger still) dort, wo ein Panel stand: links, wo das linke Panel stand, oder unten, wo die untere Leiste stand. Die Panels kommen zurück. Dieses lange Drücken geht nicht an die Karte weiter: Die Karte verschiebt sich nicht und es öffnet sich keine Tonnen- oder Positionsinfo.
- Ein kurzes Tippen an dieser Stelle wirkt wie gewohnt auf die Karte, zum Beispiel für die Objektinfo. Die Panels bleiben dann ausgeblendet.
- Bewegt sich Ihr Finger mehr als etwa 10 Pixel oder setzen Sie einen zweiten Finger auf, zählt es nicht als langes Drücken, und Sie verschieben oder zoomen wie gewohnt.
- Mit der Einstellung „long press anywhere on the map“ funktioniert langes Drücken überall auf der Karte.
- Sind die Panels wieder sichtbar, funktioniert ein Tippen auf ein Fensterchen wie immer. Wer auf ein Fensterchen tippt, um zu den Instrumentenseiten zu gehen, drückt also zuerst lange, um die Fensterchen zu zeigen, und tippt dann auf das Fensterchen.
- Die Zeitleiste der RWS-Ebene funktioniert genauso: kurzes Tippen geht an die Karte, langes Drücken holt die Zeitleiste zurück.

### Timer beim Betrachten

- Solange die Panels sichtbar sind, startet jede Berührung den Timer neu, auch Verschieben und Zoomen der Karte.
- Sind sie schon ausgeblendet, bleiben sie beim Verschieben und Zoomen ausgeblendet. Nur langes Drücken dort, wo sie standen, zeigt sie wieder.

### Ein und aus über Tools

Auf dem Navigationsbildschirm: Taste **Tools** → **Auto hide navigation panels**. Die Zeile ist hervorgehoben, wenn das automatische Ausblenden eingeschaltet ist. Ein Tippen schaltet es ein oder aus; AvNav zeigt eine Meldung. Schalten Sie es aus, erscheinen die Panels sofort.

AvNav bietet Plugins keinen offiziellen Weg, diesem Menü etwas hinzuzufügen. Das Plugin fügt die Zeile selbst hinzu, wenn sich das Menü öffnet. Nach einem künftigen AvNav-Update kann die Zeile deshalb wegfallen. Der Rest des Plugins funktioniert dann weiter. Ein- und ausschalten geht dann auf zwei andere Arten:

- über die Einstellungen: **Menu** → **User Apps** → Taste **Panels** → Haken **Auto hide navigation panels**;
- über die Taste **Widgets** in der Tastenleiste des Navigationsbildschirms. Diese Taste schalten Sie in denselben Einstellungen mit **Button on map page** ein.

### Taste auf dem Navigationsbildschirm

Schalten Sie in den Einstellungen „Button on map page“ ein, erscheint eine Taste **Widgets** in der Tastenleiste rechts. Sie blendet die Panels sofort aus oder ein, unabhängig vom Timer.

## Einstellungen

**Menu** → **User Apps** → Taste **Panels** (Autohide nav widget panels). Bei jeder Einstellung gibt das Fragezeichen eine kurze Erklärung. Mit **Ok** speichern Sie, mit **Cancel** verwerfen Sie die Änderungen. Die Einstellungen werden auf dem Gerät selbst gespeichert: Ein Tablet und ein Telefon können jeweils eigene Einstellungen haben.

| Einstellung | Standard | Bedeutung |
| --- | --- | --- |
| Auto hide navigation panels | ein | Automatisches Ausblenden ein oder aus. Derselbe Schalter wie in Tools. |
| Hide after (mm:ss) | 00:30 | Zeit ohne Berührung, bis die Panels verschwinden, zum Beispiel 00:30 oder 02:00 (höchstens 99:59). 00:00 schaltet das Ausblenden aus. |
| Hide left panel | ein | Das linke Widget-Panel einbeziehen. |
| Hide bottom panel | ein | Die untere Widget-Leiste einbeziehen. |
| Show again on | long press where the panels were | Langes Drücken dort, wo die Panels standen, oder überall auf der Karte (long press anywhere on the map). |
| Button on map page | aus | Zusätzliche Taste „Widgets“ in der Tastenleiste. |
| Fade | ein | Kurzes Verblassen beim Aus- und Einblenden, oder sofort wechseln. |

## Zusammen mit der Maßstabsleiste

Das [Maßstabsleisten-Plugin](https://github.com/teesix/avnav-scalebar-double-uom-full-zoom) mit Position „auto“ sucht sich selbst die freie Ecke unten links, neben dem linken Panel und über der unteren Leiste. Ausgeblendete Panels zählt es nicht mit. Verschwinden die Fensterchen, rückt die Leiste von selbst in die echte Ecke unten links; kommen sie zurück, rückt sie wieder mit. An der Maßstabsleiste müssen Sie nichts einstellen.

Steht die Maßstabsleiste in der Ecke an einer Stelle, wo ein Panel stand, holt langes Drücken auf die Leiste die Panels zurück. Die Leiste selbst reagiert nicht auf Berühren, es geht also nichts verloren.

## Fehlerbehebung

| Was Sie sehen | Lösung |
| --- | --- |
| Panels verschwinden nie | Prüfen Sie Tools → Auto hide navigation panels (muss hervorgehoben sein) und Hide after (nicht 00:00). Ist das Layout im Bearbeitungsmodus oder ein Dialog offen, wird nichts ausgeblendet. |
| Zeile fehlt in Tools | Prüfen Sie auf der Seite Plugins, ob `user-autohide-nav-widget-panels` aktiv ist, und laden Sie AvNav neu. Fehlt sie nach einem AvNav-Update, verwenden Sie die Einstellungen (**Menu** → **User Apps** → **Panels**) oder die Taste **Widgets** (einschalten mit **Button on map page** in diesen Einstellungen). |
| Einstellungen nicht zu finden | **Menu** → **User Apps** → Taste **Panels**. Steht sie nicht da, ist das Plugin nicht geladen: Laden Sie AvNav neu. |
| Panels kommen nicht zurück | Halten Sie den Finger wirklich eine halbe Sekunde still dort, wo ein Panel stand. Oder wählen Sie Show again on: long press anywhere on the map. |
| Kurzes Tippen zeigt Objektinfo statt der Panels | Das ist so gewollt: kurzes Tippen wirkt auf die Karte, langes Drücken holt die Panels zurück. |
| Tasten rechts bleiben stehen | Die blendet AvNav selbst aus: Display Settings → Buttons → auto hide buttons on NavPage. |

## Fragen und Rückmeldungen

Haben Sie eine Frage, funktioniert etwas nicht, oder haben Sie eine Idee? Nutzen Sie die Seite [Discussions](https://github.com/teesix/avnav-autohide-nav-widget-panels/discussions) dieses Plugins.

- **Lesen** kann jeder, auch ohne Konto.
- **Eine Frage stellen oder antworten** geht nur mit einem (kostenlosen) GitHub-Konto. Sie können eines unter [github.com/signup](https://github.com/signup) anlegen.
- Nennen Sie in Ihrer Nachricht Ihre AvNav-Version, Ihr Gerät und die Version des Plugins. Ein Screenshot hilft sehr.

## Lizenz

MIT, © 2026 teesix. Siehe [LICENSE](https://github.com/teesix/avnav-autohide-nav-widget-panels/blob/main/LICENSE).
