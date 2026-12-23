# J.A.R.V.I.S. Core 0.1

Ein kostenloser, lokaler Web-App-Prototyp.

## Was bereits funktioniert
- Dashboard mit Aufgaben- und Terminübersicht
- Aufgaben mit Priorität, abhaken und löschen
- Termine mit Datum/Uhrzeit und Typ
- Hauptziel mit Fortschrittsanzeige
- Notizen
- Einfacher lokaler Befehls-Kern im JARVIS-Chat
- Speicherung im Browser über `localStorage`
- PWA-Grundgerüst

## Ehrliche Einschränkung
Version 0.1 nutzt **keine externe KI-API**. Der Chat ist ein lokaler Befehls-Kern mit festen Erkennungsregeln, kein frei formulierendes Sprachmodell. Dadurch entstehen keine API-Kosten. Daten liegen zunächst nur in diesem Browser auf diesem Gerät. Browserdaten löschen kann gespeicherte Inhalte entfernen. Vor größeren Änderungen daher regelmäßig ein Backup ergänzen/exportieren.

## Lokal testen
`index.html` in einem Browser öffnen. Für Service Worker/PWA und GitHub Pages über HTTP/HTTPS bereitstellen.

## Kostenlos mit GitHub Pages
1. Ein persönliches GitHub-Konto und ein neues **öffentliches** Repository erstellen.
2. Diese Dateien in das Repository hochladen.
3. In `Settings > Pages` als Quelle `Deploy from a branch` wählen und `main` / `/(root)` einstellen.
4. Speichern und die angezeigte Pages-Adresse öffnen.

GitHub Pages im Free-Tarif funktioniert für öffentliche Repositories. GitHub Codespaces bietet für persönliche Free-Konten ein monatliches Kontingent; wenn es ausgeschöpft ist und keine Zahlungsmethode hinterlegt ist, wird der kostenpflichtige Mehrverbrauch blockiert.

## Nächste Ausbaustufen
1. Export/Import der Daten als JSON
2. Bessere natürliche Befehle und Bestätigungsdialoge
3. Optionale Anmeldung und geräteübergreifende Synchronisierung über einen kostenlosen Backend-Tarif
4. Später: lokales oder anderweitig regelkonformes Sprachmodell, sofern ohne laufende Kosten nutzbar
