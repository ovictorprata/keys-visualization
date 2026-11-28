# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · **Polski** · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Pokazuje na ekranie naciskane klawisze i skróty – do nagrań ekranu, lekcji i prezentacji. Inspirowany [keyviz](https://github.com/mulaRahul/keyviz) i napisany od zera z naciskiem na wizualną konfigurację: zamiast wpisywać współrzędne X i Y, **przeciągasz klawisze** tam, gdzie mają się pojawiać.

## Pobieranie

Kliknij plik, aby pobrać najnowszą wersję, lub zobacz wszystkie wersje w [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| Plik | Dla kogo |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Standardowy instalator Windows |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Instalator, który nie wymaga uprawnień administratora |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Uruchamia się bezpośrednio, bez instalacji |

Wymaga Windows 10 lub 11 (korzysta z WebView2, który jest w systemie). Aplikacja nie ma jeszcze podpisu cyfrowego, więc Windows może pokazać ostrzeżenie SmartScreen: kliknij **Więcej informacji → Uruchom mimo to**.

## Jak używać

- Okno ustawień ma menu boczne z sekcjami **Położenie**, **Klawisze**, **Wygląd**, **Mysz** i **Ogólne**.
- W **Położeniu** widać miniaturę monitora. **Przeciągnij klawisze**, aby je ustawić, i **pociągnij za rogi**, aby zmienić rozmiar. Przyciągają się do krawędzi i środka; przytrzymaj **Alt**, aby ustawić je swobodnie. Strzałki na klawiaturze pozwalają na precyzyjne dopasowanie.
- **Dopasuj na prawdziwym ekranie** przyciemnia ekran, aby przeciągać i skalować klawisze dokładnie tam, gdzie się pojawią. Enter lub Esc kończy.
- Kombinacje z tym samym modyfikatorem pozostają razem: przytrzymanie `Ctrl` i naciśnięcie `K`, a potem `E` daje jedną kombinację. Powtórzony klawisz pokazuje licznik w rogu.
- Zamknięcie okna nie wyłącza aplikacji. Pozostaje w zasobniku systemowym, gdzie można ją **wstrzymać**, otworzyć ustawienia lub **zakończyć**.

## Opcje

- **Klawisze:** tylko skróty lub wszystko, co piszesz; które klawisze pojawiają się osobno (Esc, Tab, F1–F12 i Print Screen są domyślnie włączone; Enter, Backspace, strzałki i inne można włączyć); układ klawiatury (automatyczny, ABNT2 lub amerykański); ile kombinacji jest widocznych i jak długo
- **Wygląd:** klawisze wypukłe lub płaskie, kolor i krycie klawisza, kolor tekstu, wielkość liter, symbol, nazwa lub oba dla klawiszy takich jak Shift i Enter, rozmiar, rogi, animacja i jej czas trwania
- **Mysz:** okrąg w miejscu kliknięcia (kolor, rozmiar i odległość od kliknięcia), użyty przycisk i skróty takie jak `Ctrl + Klik`
- **Ogólne:** język, uruchamianie z Windows i przywracanie ustawień domyślnych

Klawisze zależne od układu, jak brazylijskie **Ç**, pokazują właściwy znak, a AltGr nie tworzy fantomowego Ctrl. Przechwytywanie nie zakłóca znaków diakrytycznych (klawiszy martwych).

## Języki

Aplikacja jest dostępna w 15 językach: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 i Bahasa Indonesia. Domyślnie korzysta z języka systemu; można go zmienić w sekcji **Ogólne**.

## Rozwój

Wymagania: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) oraz w Windows [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) z pakietem „Programowanie aplikacji klasycznych w języku C++”.

```bash
npm install
npm run app:dev     # otwiera aplikację z automatycznym przeładowaniem
npm run app:build   # buduje .msi, -setup.exe i .exe w src-tauri/target/release
```

`npm run dev` otwiera tylko interfejs w przeglądarce, z klawiszami symulowanymi przez stronę: wygodne do pracy nad wyglądem bez kompilowania Rusta.

## Publikowanie wersji

1. Zaktualizuj wersję w `package.json`, `src-tauri/Cargo.toml` i `src-tauri/tauri.conf.json`.
2. Utwórz i wypchnij tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions buduje `.msi`, `-setup.exe` i przenośny `.exe` oraz dołącza je do wydania. Każdy push do `main` i każdy pull request również budują instalatory, dostępne w *Actions → uruchomienie → Artifacts*.

## Licencja

MIT
