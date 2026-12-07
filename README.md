# Chroniken des Wissens – Die Lernakademie

**Version 0.1.1**

Eine kostenlose Lernplattform im Stil von „Chroniken der Drachen“ – unabhängig von der D&D-Website.

## Design 0.1.1
- Jugendlicher Dark-Mode mit Violett, Mint und Koralle, großen Touch-Zielen und responsiven Karten
- Alltagsbezogene Startseite mit Mode, Prellball und Drama
- Geschlechtsneutrale Erfolgsbezeichnungen
- Das neue Design liegt getrennt in `css/teen-theme.css`; `css/style.css` bleibt als stabile Basis bestehen
- Der Service-Worker-Cache wurde auf `chroniken-wissen-v0.1.1` angehoben; vorhandene Lernstände bleiben erhalten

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
0.1.1 – Jugendliches Design (2026-12-07), ohne Änderungen am Aufgabenkatalog oder Speicherformat.
