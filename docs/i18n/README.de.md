# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Zeigt die Tasten und Tastenkürzel, die du drückst, auf dem Bildschirm an – für Bildschirmaufnahmen, Unterricht und Präsentationen. Inspiriert von [keyviz](https://github.com/mulaRahul/keyviz) und von Grund auf neu gebaut, mit Fokus auf visueller Einrichtung: Statt X- und Y-Koordinaten einzutippen, **ziehst du die Tasten** dorthin, wo sie erscheinen sollen.

## Herunterladen

Klicke auf eine Datei, um die neueste Version herunterzuladen, oder sieh dir alle Versionen unter [Releases](https://github.com/ovictorprata/keys-visualization/releases) an:

| Datei | Wofür |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Standard-Installationsprogramm für Windows |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Installationsprogramm ohne Administratorrechte |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Läuft direkt, ohne Installation |

Benötigt Windows 10 oder 11 (nutzt WebView2, das im System enthalten ist). Die App ist noch nicht digital signiert, daher kann Windows eine SmartScreen-Warnung zeigen: Klicke auf **Weitere Informationen → Trotzdem ausführen**.

## Bedienung

- Das Einstellungsfenster hat ein Seitenmenü mit **Position**, **Tasten**, **Darstellung**, **Maus** und **Allgemein**.
- Unter **Position** siehst du eine Miniatur deines Monitors. **Ziehe die Tasten**, um sie zu platzieren, und **ziehe an den Ecken**, um ihre Größe zu ändern. Sie rasten an den Rändern und in der Mitte ein; halte **Alt** gedrückt, um sie frei zu platzieren. Die Pfeiltasten dienen zur Feinjustierung.
- **Auf dem echten Bildschirm anpassen** dunkelt den Bildschirm ab, damit du die Tasten genau dort ziehen und skalieren kannst, wo sie erscheinen. Enter oder Esc beendet den Modus.
- Kombinationen mit demselben Modifikator bleiben zusammen: `Strg` gedrückt halten und dann `K` und `E` drücken ergibt eine einzige Kombination. Wiederholte Tasten zeigen einen Zähler in ihrer Ecke.
- Das Schließen des Fensters beendet die App nicht. Sie bleibt im Infobereich, wo du sie **pausieren**, die Einstellungen öffnen oder sie **beenden** kannst.

## Optionen

- **Tasten:** nur Tastenkürzel oder alles, was du tippst; welche Tasten einzeln erscheinen (Esc, Tab, F1–F12 und Druck sind standardmäßig an; Enter, Rücktaste, Pfeiltasten und weitere lassen sich einschalten); Tastaturlayout (automatisch, ABNT2 oder US); wie viele Kombinationen sichtbar bleiben und wie lange
- **Darstellung:** erhabene oder flache Tasten, Tastenfarbe und Deckkraft, Textfarbe, Groß-/Kleinschreibung, Symbol, Name oder beides bei Tasten wie Umschalt und Enter, Größe, Ecken, Animation und ihre Dauer
- **Maus:** ein Kreis an der Klickstelle (Farbe, Größe und Abstand zum Klick), welche Maustaste benutzt wurde und Kürzel wie `Strg + Klick`
- **Allgemein:** Sprache, mit Windows starten und Standardwerte wiederherstellen

Layoutabhängige Tasten wie das brasilianische **Ç** zeigen das richtige Zeichen, und AltGr erzeugt kein Phantom-Strg. Die Erfassung stört keine Akzente (Tottasten).

## Sprachen

Die App ist in 15 Sprachen verfügbar: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 und Bahasa Indonesia. Standardmäßig folgt sie der Systemsprache; du kannst sie unter **Allgemein** ändern.

## Entwicklung

Voraussetzungen: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) und unter Windows die [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) mit „Desktopentwicklung mit C++“.

```bash
npm install
npm run app:dev     # öffnet die App mit automatischem Neuladen
npm run app:build   # erstellt .msi, -setup.exe und .exe in src-tauri/target/release
```

`npm run dev` öffnet nur die Oberfläche im Browser, mit von der Seite simulierten Tasten: praktisch, um am Aussehen zu arbeiten, ohne Rust zu kompilieren.

## Version veröffentlichen

1. Aktualisiere die Version in `package.json`, `src-tauri/Cargo.toml` und `src-tauri/tauri.conf.json`.
2. Erstelle den Tag und pushe ihn:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions erstellt die `.msi`, die `-setup.exe` und die portable `.exe` und hängt sie an das Release an. Jeder Push auf `main` und jeder Pull Request erstellt ebenfalls die Installationsprogramme, zu finden unter *Actions → Ausführung → Artifacts*.

## Lizenz

MIT
