# Chroniken des Wissens – Die Lernakademie

**Version 0.1.0**

Eine kostenlose Lernplattform im Stil von „Chroniken der Drachen“ – unabhängig von der D&D-Website.

## Inhalt
- Lineare Gleichungssysteme (LGS) mit 10 Lernkapiteln, 50 Übungsaufgaben und 25 Begriffen
- Gleichsetzungs-, Einsetzungs- und Additionsverfahren
- Grafisches Verfahren, Lösungsarten, Sachaufgaben und Fehlersuche
- Interaktive Übungsarena, drei Prüfungsumfänge, Rechenkern und Lernfortschritt
- Speicherung auf dem jeweiligen Gerät per localStorage
- Service Worker für Offline-Nutzung nach dem ersten erfolgreichen Laden

## Öffentliche Website
https://stevemcbreve.github.io/chroniken-des-wissens/

Zur Aktivierung im GitHub-Repository **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save** wählen.

## Technik
Reines HTML, CSS und JavaScript ohne externe Abhängigkeiten oder Server. Einstiegspunkt: `index.html`. Relative Dateipfade erlauben Betrieb in GitHub-Projekt-Unterordnern.

## Datenschutz und Grenzen
Keine Anmeldung, kein Backend und keine Cloud-Synchronisierung. Lernstände sind ausschließlich im jeweiligen Browser gespeichert. Beim Löschen der Browserdaten können sie verloren gehen; eine Sicherung ist in der Anwendung möglich.

## Version
0.1.0 – Erstveröffentlichung.
