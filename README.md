# Keys Visualization

**English** · [Português (Brasil)](docs/i18n/README.pt-BR.md) · [Español](docs/i18n/README.es.md) · [Français](docs/i18n/README.fr.md) · [Deutsch](docs/i18n/README.de.md) · [Italiano](docs/i18n/README.it.md) · [Nederlands](docs/i18n/README.nl.md) · [Polski](docs/i18n/README.pl.md) · [Русский](docs/i18n/README.ru.md) · [Українська](docs/i18n/README.uk.md) · [Türkçe](docs/i18n/README.tr.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md) · [简体中文](docs/i18n/README.zh-CN.md) · [Bahasa Indonesia](docs/i18n/README.id.md)

Shows the keys and shortcuts you press on screen, for screen recordings, classes and presentations. Inspired by [keyviz](https://github.com/mulaRahul/keyviz) and built from scratch with a focus on visual setup: instead of typing X and Y coordinates, you **drag the keys** to where you want them.

## Download

Click a file to download the latest version, or see every version under [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| File | For |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Standard Windows installer |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Installer that does not ask for administrator permission |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Runs directly, without installing |

Requires Windows 10 or 11 (it uses WebView2, which ships with the system). The app is not digitally signed yet, so Windows may show a SmartScreen warning: click **More info → Run anyway**.

## How to use

- The settings window has a side menu with **Position**, **Keys**, **Appearance**, **Mouse** and **General**.
- In **Position** you see a miniature of your monitor. **Drag the keys** to place them and **pull the corners** to resize them. They snap to the edges and the center; hold **Alt** to place them freely. The arrow keys fine-tune the position.
- **Adjust on the real screen** dims the screen so you can drag and resize the keys exactly where they will appear. Press Enter or Esc to finish.
- Combinations with the same modifier stay together: holding `Ctrl` and pressing `K` then `E` shows a single combination. Repeating a key shows a counter in its corner.
- Closing the window does not quit the app. It stays in the system tray, where you can **pause** it, open the settings or **quit**.

## Options

- **Keys:** shortcuts only or everything you type; which keys appear on their own (Esc, Tab, F1–F12 and Print Screen are on by default; Enter, Backspace, arrows and others can be turned on); keyboard layout (automatic, ABNT2 or US); how many combinations stay visible and for how long
- **Appearance:** raised or flat keys, key color and opacity, text color, letter case, symbol, name or both for keys such as Shift and Enter, size, corners, animation and its duration
- **Mouse:** a circle where you click (color, size and distance from the click), which button was used and shortcuts such as `Ctrl + Click`
- **General:** language, start with Windows and restore defaults

Layout-dependent keys, such as the Brazilian **Ç**, show the right character, and AltGr does not produce a phantom Ctrl. Capturing keys does not interfere with accents (dead keys).

## Languages

The app is available in 15 languages: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 and Bahasa Indonesia. It follows the system language by default; you can change it under **General**.

## Development

Requirements: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) and, on Windows, [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with "Desktop development with C++".

```bash
npm install
npm run app:dev     # opens the app with hot reload
npm run app:build   # builds the .msi, the -setup.exe and the .exe in src-tauri/target/release
```

`npm run dev` opens only the interface in the browser, with keys simulated by the page itself: handy for working on the visuals without compiling Rust.

## Publishing a release

1. Update the version in `package.json`, `src-tauri/Cargo.toml` and `src-tauri/tauri.conf.json`.
2. Create and push the tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions builds the `.msi`, the `-setup.exe` and the portable `.exe` and attaches them to the release. Every push to `main` and every pull request also builds the installers, available under *Actions → run → Artifacts*.

## License

MIT
