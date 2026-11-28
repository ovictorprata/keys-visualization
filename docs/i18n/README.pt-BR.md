# Keys Visualization

[English](../../README.md) · **Português (Brasil)** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Mostra na tela as teclas e atalhos que você pressiona, para gravações de tela, aulas e apresentações. Inspirado no [keyviz](https://github.com/mulaRahul/keyviz) e feito do zero com foco na configuração visual: em vez de digitar coordenadas X e Y, você **arrasta as teclas** para onde quer que elas apareçam.

## Baixar

Clique no arquivo para baixar a versão mais recente, ou veja todas as versões em [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| Arquivo | Para quem |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Instalador padrão do Windows |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Instalador que não pede permissão de administrador |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Roda direto, sem instalar |

Requer Windows 10 ou 11 (usa o WebView2, que já vem no sistema). Como o app ainda não tem assinatura digital, o Windows pode mostrar o aviso do SmartScreen: clique em **Mais informações → Executar assim mesmo**.

## Como usar

- A janela de configurações tem um menu lateral com **Posição**, **Teclas**, **Aparência**, **Mouse** e **Geral**.
- Em **Posição** aparece uma miniatura do seu monitor. **Arraste as teclas** para posicionar e **puxe os cantos** para mudar o tamanho. Elas encaixam nas bordas e no centro; segure **Alt** para soltar livre. As setas do teclado ajustam fino.
- **Ajustar na tela real** escurece a tela e deixa você arrastar e redimensionar as teclas no lugar exato. Enter ou Esc concluem.
- Combinações com o mesmo modificador ficam juntas: `Ctrl` segurado com `K` e depois `E` aparece como uma combinação só. Repetir a mesma tecla mostra um contador no canto dela.
- Fechar a janela não encerra o app. Ele continua na bandeja do sistema, onde dá para **pausar**, abrir as configurações ou **sair**.

## Opções

- **Teclas:** só atalhos ou tudo que você digita; quais teclas aparecem sozinhas (Esc, Tab, F1 a F12 e Print Screen vêm ligadas; Enter, Backspace, setas e outras podem ser ligadas); layout do teclado (automático, ABNT2 ou americano); quantas combinações ficam visíveis e por quanto tempo
- **Aparência:** teclas em relevo ou planas, cor e opacidade da tecla, cor do texto, maiúsculas/minúsculas, símbolo, nome ou ambos em teclas como Shift e Enter, tamanho, cantos, animação e duração
- **Mouse:** círculo no clique (cor, tamanho e distância do clique), qual botão foi usado e atalhos como `Ctrl + Clique`
- **Geral:** idioma, abrir junto com o Windows e restaurar padrões

Teclas que dependem do layout, como o **Ç** do ABNT2, aparecem com o caractere certo, e o AltGr não gera um Ctrl fantasma. A captura não interfere nos acentos.

## Idiomas

O app está disponível em 15 idiomas: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 e Bahasa Indonesia. Por padrão segue o idioma do sistema; dá para trocar em **Geral**.

## Desenvolvimento

Pré-requisitos: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) e, no Windows, o [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) com "Desenvolvimento para desktop com C++".

```bash
npm install
npm run app:dev     # abre o app com recarga automática
npm run app:build   # gera .msi, -setup.exe e o .exe em src-tauri/target/release
```

`npm run dev` abre só a interface no navegador, com as teclas simuladas pela própria página: útil para mexer no visual sem compilar o Rust.

## Publicar uma versão

1. Atualize o número da versão em `package.json`, `src-tauri/Cargo.toml` e `src-tauri/tauri.conf.json`.
2. Crie e envie a tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

O GitHub Actions gera e anexa o `.msi`, o `-setup.exe` e o `.exe` portátil na release. A cada push na `main` e em cada pull request, os instaladores também são gerados, em *Actions → execução → Artifacts*.

## Licença

MIT
