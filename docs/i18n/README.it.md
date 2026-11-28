# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Italiano** · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Mostra sullo schermo i tasti e le scorciatoie che premi, per registrazioni dello schermo, lezioni e presentazioni. Ispirato a [keyviz](https://github.com/mulaRahul/keyviz) e creato da zero con attenzione alla configurazione visiva: invece di digitare le coordinate X e Y, **trascini i tasti** dove vuoi che appaiano.

## Scarica

Fai clic su un file per scaricare l’ultima versione, oppure vedi tutte le versioni in [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| File | Per chi |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Programma di installazione standard di Windows |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Programma di installazione che non chiede i permessi di amministratore |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Si avvia direttamente, senza installazione |

Richiede Windows 10 o 11 (usa WebView2, già incluso nel sistema). L’app non ha ancora una firma digitale, quindi Windows potrebbe mostrare l’avviso di SmartScreen: fai clic su **Ulteriori informazioni → Esegui comunque**.

## Come si usa

- La finestra delle impostazioni ha un menu laterale con **Posizione**, **Tasti**, **Aspetto**, **Mouse** e **Generale**.
- In **Posizione** vedi una miniatura del tuo monitor. **Trascina i tasti** per posizionarli e **tira gli angoli** per ridimensionarli. Si agganciano ai bordi e al centro; tieni premuto **Alt** per posizionarli liberamente. Le frecce della tastiera regolano la posizione con precisione.
- **Regola sullo schermo reale** oscura lo schermo per trascinare e ridimensionare i tasti esattamente dove appariranno. Invio o Esc per terminare.
- Le combinazioni con lo stesso modificatore restano insieme: tenere premuto `Ctrl` e poi premere `K` ed `E` mostra un’unica combinazione. Ripetere un tasto mostra un contatore nel suo angolo.
- Chiudere la finestra non chiude l’app. Resta nell’area di notifica, dove puoi **metterla in pausa**, aprire le impostazioni o **uscire**.

## Opzioni

- **Tasti:** solo scorciatoie o tutto ciò che digiti; quali tasti appaiono da soli (Esc, Tab, F1–F12 e Stamp sono attivi per impostazione predefinita; Invio, Backspace, frecce e altri si possono attivare); layout della tastiera (automatico, ABNT2 o americano); quante combinazioni restano visibili e per quanto tempo
- **Aspetto:** tasti in rilievo o piatti, colore e opacità del tasto, colore del testo, maiuscole/minuscole, simbolo, nome o entrambi per tasti come Maiusc e Invio, dimensione, angoli, animazione e durata
- **Mouse:** un cerchio dove fai clic (colore, dimensione e distanza dal clic), il pulsante usato e scorciatoie come `Ctrl + Clic`
- **Generale:** lingua, avvio con Windows e ripristino dei valori predefiniti

I tasti che dipendono dal layout, come la **Ç** brasiliana, mostrano il carattere corretto, e AltGr non genera un Ctrl fantasma. L’acquisizione non interferisce con gli accenti (tasti morti).

## Lingue

L’app è disponibile in 15 lingue: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 e Bahasa Indonesia. Per impostazione predefinita segue la lingua del sistema; puoi cambiarla in **Generale**.

## Sviluppo

Requisiti: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) e, su Windows, [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) con "Sviluppo di applicazioni desktop con C++".

```bash
npm install
npm run app:dev     # apre l’app con ricaricamento automatico
npm run app:build   # genera .msi, -setup.exe ed .exe in src-tauri/target/release
```

`npm run dev` apre solo l’interfaccia nel browser, con tasti simulati dalla pagina stessa: utile per lavorare sull’aspetto senza compilare Rust.

## Pubblicare una versione

1. Aggiorna la versione in `package.json`, `src-tauri/Cargo.toml` e `src-tauri/tauri.conf.json`.
2. Crea e invia il tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions genera il `.msi`, il `-setup.exe` e l’`.exe` portatile e li allega alla release. Ogni push su `main` e ogni pull request generano anche i programmi di installazione, disponibili in *Actions → esecuzione → Artifacts*.

## Licenza

MIT
