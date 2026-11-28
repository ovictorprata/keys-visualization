# Keys Visualization

Mostra na tela as teclas e atalhos que você pressiona, para gravações de tela, aulas e apresentações. Inspirado no [keyviz](https://github.com/mulaRahul/keyviz), feito do zero com foco em configuração visual: em vez de digitar coordenadas X e Y, você **arrasta as teclas** para o lugar onde quer que elas apareçam.

## Baixar

Vá em [Releases](https://github.com/ovictorprata/keys-visualization/releases) e escolha:

| Arquivo | Para quem |
| --- | --- |
| `Keys Visualization_x.y.z_x64_pt-BR.msi` | Instalador padrão do Windows |
| `Keys Visualization_x.y.z_x64-setup.exe` | Instalador que não pede permissão de administrador |
| `Keys-Visualization-vx.y.z-portatil.exe` | Roda direto, sem instalar |

Requer Windows 10 ou 11 (usa o WebView2, que já vem no sistema). Como o app ainda não tem assinatura digital, o Windows pode mostrar o aviso do SmartScreen: clique em **Mais informações → Executar assim mesmo**.

## Como usar

- A janela de configurações tem um menu lateral com **Posição**, **Teclas**, **Aparência**, **Mouse** e **Geral**.
- Em **Posição** aparece uma miniatura do seu monitor. **Arraste as teclas** para posicionar e **puxe os cantos** para mudar o tamanho. Elas encaixam nas bordas e no centro; segure **Alt** para soltar livre. As setas do teclado ajustam fino.
- **Ajustar na tela real** escurece a tela e deixa você arrastar e redimensionar no lugar exato. Enter ou Esc concluem.
- Combinações seguidas com o mesmo modificador ficam juntas: `Ctrl` segurado com `K` e depois `E` aparece como uma combinação só. Repetir a mesma tecla mostra um contador no canto dela.
- Fechar a janela não encerra o app. Ele continua na bandeja do sistema, onde dá para **pausar**, abrir as configurações ou **sair**.

### Opções

- **Teclas:** só atalhos ou tudo que você digita; quais teclas aparecem sozinhas (Esc, Tab, F1 a F12 e Print Screen vêm ligadas; Enter, Backspace, setas e outras podem ser ligadas); layout do teclado (automático, ABNT2 ou americano); quantas combinações ficam visíveis e por quanto tempo
- **Aparência:** em relevo ou plana, cor e opacidade da tecla, cor do texto, maiúsculas/minúsculas, teclas como Shift e Enter com símbolo, nome ou ambos, tamanho, cantos, animação e duração
- **Mouse:** círculo no clique (cor e tamanho), indicador de qual botão foi usado e atalhos como `Ctrl + Clique`
- **Geral:** abrir junto com o Windows e restaurar padrões

Teclas que dependem do layout, como o **Ç** do ABNT2, aparecem com o caractere certo, e o AltGr não gera um Ctrl fantasma. A captura não interfere nos acentos.

## Desenvolvimento

Pré-requisitos: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) e, no Windows, o [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) com "Desenvolvimento para desktop com C++".

```bash
npm install
npm run app:dev     # abre o app com recarga automática
npm run app:build   # gera .msi, -setup.exe e o .exe em src-tauri/target/release
```

`npm run dev` abre só a interface no navegador, com as teclas simuladas pela própria página: útil para mexer no visual sem compilar o Rust.

### Estrutura

```
src/
  settings/   janela de configurações (miniatura do monitor, painel de opções)
  overlay/    janela transparente que mostra as teclas e o modo de ajuste na tela
  shared/     configurações, histórico de teclas, cálculo de posição e componentes das teclas
src-tauri/
  src/input/  captura global (hooks nativos no Windows, rdev no macOS/Linux)
  src/        janelas, bandeja do sistema e configurações salvas em JSON
```

### Publicar uma versão

1. Atualize o número da versão em `package.json`, `src-tauri/Cargo.toml` e `src-tauri/tauri.conf.json`.
2. Crie e envie a tag:
   ```bash
   git tag v0.1.0
   git push origin v0.1.0
   ```
3. O GitHub Actions gera e anexa o `.msi`, o `-setup.exe` e o portátil na release.

A cada push na `main` e em cada pull request, o workflow **Build Windows** também gera os instaladores, disponíveis em *Actions → execução → Artifacts*.

## Licença

MIT
