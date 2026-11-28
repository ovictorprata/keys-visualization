# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · **Nederlands** · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Toont de toetsen en sneltoetsen die je indrukt op het scherm, voor schermopnames, lessen en presentaties. Geïnspireerd door [keyviz](https://github.com/mulaRahul/keyviz) en vanaf nul gebouwd met de nadruk op visuele instelling: in plaats van X- en Y-coördinaten in te typen, **sleep je de toetsen** naar waar je ze wilt hebben.

## Downloaden

Klik op een bestand om de nieuwste versie te downloaden, of bekijk alle versies onder [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| Bestand | Voor wie |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Standaard Windows-installatieprogramma |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Installatieprogramma zonder beheerdersrechten |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Start direct, zonder installatie |

Vereist Windows 10 of 11 (gebruikt WebView2, dat bij het systeem zit). De app is nog niet digitaal ondertekend, dus Windows kan een SmartScreen-waarschuwing tonen: klik op **Meer informatie → Toch uitvoeren**.

## Gebruik

- Het instellingenvenster heeft een zijmenu met **Positie**, **Toetsen**, **Weergave**, **Muis** en **Algemeen**.
- Bij **Positie** zie je een miniatuur van je beeldscherm. **Sleep de toetsen** om ze te plaatsen en **trek aan de hoeken** om de grootte te wijzigen. Ze lijnen uit op de randen en het midden; houd **Alt** ingedrukt om ze vrij te plaatsen. De pijltjestoetsen verfijnen de positie.
- **Aanpassen op het echte scherm** verduistert het scherm zodat je de toetsen precies daar sleept en schaalt waar ze verschijnen. Enter of Esc om af te ronden.
- Combinaties met dezelfde modificatietoets blijven samen: `Ctrl` ingedrukt houden en dan `K` en `E` indrukken toont één combinatie. Een herhaalde toets krijgt een teller in de hoek.
- Het venster sluiten stopt de app niet. Hij blijft in het systeemvak, waar je hem kunt **pauzeren**, de instellingen kunt openen of kunt **afsluiten**.

## Opties

- **Toetsen:** alleen sneltoetsen of alles wat je typt; welke toetsen los verschijnen (Esc, Tab, F1–F12 en Print Screen staan standaard aan; Enter, Backspace, pijltjes en andere kun je aanzetten); toetsenbordindeling (automatisch, ABNT2 of VS); hoeveel combinaties zichtbaar blijven en hoe lang
- **Weergave:** verhoogde of platte toetsen, toetskleur en dekking, tekstkleur, hoofdletters/kleine letters, symbool, naam of beide voor toetsen als Shift en Enter, grootte, hoeken, animatie en duur
- **Muis:** een cirkel waar je klikt (kleur, grootte en afstand tot de klik), welke knop gebruikt werd en sneltoetsen als `Ctrl + Klik`
- **Algemeen:** taal, starten met Windows en standaardinstellingen herstellen

Toetsen die afhangen van de indeling, zoals de Braziliaanse **Ç**, tonen het juiste teken, en AltGr geeft geen spook-Ctrl. Het vastleggen stoort accenten (dode toetsen) niet.

## Talen

De app is beschikbaar in 15 talen: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 en Bahasa Indonesia. Standaard volgt hij de systeemtaal; je kunt dit wijzigen onder **Algemeen**.

## Ontwikkeling

Vereisten: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) en op Windows [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) met "Desktopontwikkeling met C++".

```bash
npm install
npm run app:dev     # opent de app met automatisch herladen
npm run app:build   # bouwt .msi, -setup.exe en .exe in src-tauri/target/release
```

`npm run dev` opent alleen de interface in de browser, met toetsen die de pagina zelf simuleert: handig om aan het uiterlijk te werken zonder Rust te compileren.

## Een versie publiceren

1. Werk de versie bij in `package.json`, `src-tauri/Cargo.toml` en `src-tauri/tauri.conf.json`.
2. Maak de tag en push hem:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions bouwt de `.msi`, de `-setup.exe` en de draagbare `.exe` en voegt ze toe aan de release. Elke push naar `main` en elke pull request bouwt ook de installatieprogramma's, te vinden onder *Actions → uitvoering → Artifacts*.

## Licentie

MIT
