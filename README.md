> Version 1.1 | Upload at 12/21/2026 - 11:23 UTC
# Quotes – Zitate-App
**Sprache / Language:** [Deutsch](#deutsch) | [English](#english)

---

<a id="deutsch"></a>
# Deutsch

> **Hinweis:** Der gesamte Code (HTML, CSS, JavaScript), das Favicon und diese README wurden von KI generiert.

## Inhaltsverzeichnis

- [Über das Projekt](#über-das-projekt)
- [Funktionen](#funktionen)
- [Live (GitHub Pages)](#live-github-pages)
- [Cloud-Sync mit GitHub Gist](#cloud-sync-mit-github-gist)
- [Datenschutz und Sicherheit](#datenschutz-und-sicherheit)
- [KI-Hinweis](#ki-hinweis)

## Über das Projekt

Eine einfache Web-App zum Sammeln und Verwalten eigener Zitate.
Sie läuft komplett im Browser, braucht keinen Server und ist für die Nutzung am Handy und am Laptop ausgelegt.

## Funktionen

- Zitate mit Autor anlegen, bearbeiten und löschen
- Mehrere Kategorien pro Zitat
- Favoriten, die in jeder Sortierung oben stehen
- Suche in Zitaten und Autoren
- Mehrfachauswahl für Favorisieren, Kategorie zuweisen und Löschen
- Papierkorb mit Wiederherstellen und endgültigem Löschen
- Warnung bei möglichen Duplikaten
- Export als JSON und TXT sowie Import von JSON
- Zitate als gestaltete Bilder teilen oder speichern
- Bildstile und Formate: Quadrat (1:1), Hochformat (9:16), Querformat (16:9) und Karte (1:1,6)
- Eigene Seitenverhältnisse und Größen als Format-Presets speichern; Presets werden zusammen mit den Zitaten synchronisiert
- Oberfläche auf Deutsch und Englisch
- Optionaler Cloud-Sync über einen privaten GitHub Gist
- Alle Daten werden lokal im Browser gespeichert (`localStorage`)

## Live (GitHub Pages)

Die Seite ist erreichbar unter:

[https://nicodotpy.github.io/qoutes-pwa/](https://nicodotpy.github.io/qoutes-pwa/)

## Cloud-Sync mit GitHub Gist

Der Sync ist optional. Ohne Token bleiben alle Daten lokal auf dem Gerät.

1. Erstelle auf GitHub einen [Personal Access Token](https://github.com/settings/tokens) mit der Berechtigung `gist`.
2. Öffne in der App die **Einstellungen** und trage den Token ein.
3. Speichere die Sync-Einstellungen. Beim ersten Sync wird ein privater Gist erstellt; seine ID erscheint in den Einstellungen.
4. Trage auf jedem weiteren Gerät denselben Token und dieselbe Gist-ID ein und speichere die Einstellungen. Bei aktiviertem **Auto-Sync** werden Daten beim Start, nach Änderungen und regelmäßig im Hintergrund abgeglichen. Der Abgleich führt Änderungen zusammen, statt den Datenstand einfach zu überschreiben.
5. Bei Bedarf kannst du unter **Einstellungen → Jetzt synchronisieren** manuell abgleichen.

Zitate, Kategorien, Papierkorb und eigene Format-Presets liegen gemeinsam in `quotes_sync.json`. Aktualisiere die App auf allen Geräten, bevor du eigene Format-Presets synchronisierst: ältere App-Versionen kennen dieses zusätzliche Datenfeld nicht und können es beim Hochladen entfernen.

## Datenschutz und Sicherheit

- Zitate und Einstellungen liegen im `localStorage` deines Browsers und werden nicht an einen eigenen Server gesendet.
- Zitate, Kategorien, Papierkorb und eigene Format-Presets werden gemeinsam in der Gist-Datei `quotes_sync.json` gespeichert.
- Der GitHub-Token wird ebenfalls im Browser gespeichert. Verwende nur ein Gerät, dem du vertraust, und vergib dem Token ausschließlich die Berechtigung `gist`.
- Teile deinen Token niemals öffentlich und committe ihn nicht in das Repository.

## KI-Hinweis

Der Code (HTML, CSS, JavaScript), das Favicon und diese README wurden mit KI erzeugt.
Prüfe den Code vor dem Einsatz selbst, besonders bei der Nutzung des Cloud-Sync.

[Zurück nach oben](#quotes--zitate-app)

---
---

<a id="english"></a>
# English

> **Notice:** All code (HTML, CSS, JavaScript), the favicon and this README were generated with AI.

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Live (GitHub Pages)](#live-github-pages-1)
- [Cloud Sync with GitHub Gist](#cloud-sync-with-github-gist)
- [Privacy and Security](#privacy-and-security)
- [AI Disclosure](#ai-disclosure)

## About the Project

A simple web app for collecting and managing your own quotes.
It runs entirely in the browser, needs no server and is designed for use on both phone and laptop.

## Features

- Add, edit and delete quotes with an author
- Multiple categories per quote
- Favourites that always appear at the top in any sort order
- Search across quotes and authors
- Batch selection for favouriting, assigning categories and deleting
- Trash with restore and permanent delete
- Warning for possible duplicates
- Export as JSON and TXT, import from JSON
- Share or save quotes as styled images
- Image styles and formats: square (1:1), portrait (9:16), landscape (16:9) and card (1:1.6)
- Save custom aspect ratios and dimensions as format presets; presets sync together with quotes
- Interface in German and English
- Optional cloud sync via a private GitHub Gist
- All data is stored locally in the browser (`localStorage`)

## Live (GitHub Pages)

The site is available at:

[https://nicodotpy.github.io/qoutes-pwa/](https://nicodotpy.github.io/qoutes-pwa/)

## Cloud Sync with GitHub Gist

Sync is optional. Without a token, all data stays on your device.

1. Create a GitHub [Personal Access Token](https://github.com/settings/tokens) with the `gist` permission.
2. Open the app **Settings** and enter the token.
3. Save the sync settings. A private Gist is created on the first sync; its ID appears in Settings.
4. On each additional device, enter the same token and Gist ID and save the settings. With **Auto-sync** enabled, data syncs on startup, after changes and regularly in the background. Changes are merged rather than simply overwriting the data.
5. To sync manually, use **Settings → Sync now**.

Quotes, categories, trash and custom format presets are stored together in `quotes_sync.json`. Update the app on all devices before syncing custom format presets: older app versions do not recognize this additional data field and may remove it when they upload.

## Privacy and Security

- Quotes and settings are stored in your browser's `localStorage` and are not sent to a server of your own.
- Quotes, categories, trash and custom aspect-ratio presets are stored together in the Gist file `quotes_sync.json`.
- The GitHub token is also stored in the browser. Only use a device you trust and give the token the `gist` permission only.
- Never share your token publicly and never commit it to the repository.

## AI Disclosure

The code (HTML, CSS, JavaScript), the favicon and this README were generated with AI.
Review the code yourself before relying on it, especially when using cloud sync.

[Back to top](#quotes--zitate-app)
