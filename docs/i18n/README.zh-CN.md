# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **简体中文** · [Bahasa Indonesia](README.id.md)

在屏幕上显示你按下的按键和快捷键，适用于屏幕录制、课程和演示。灵感来自 [keyviz](https://github.com/mulaRahul/keyviz)，从零开始开发，注重可视化设置：无需输入 X、Y 坐标，只要**拖动按键**到想要显示的位置即可。

## 下载

点击文件即可下载最新版本，也可以在 [Releases](https://github.com/ovictorprata/keys-visualization/releases) 查看所有版本：

| 文件 | 适用于 |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | 标准 Windows 安装程序 |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | 无需管理员权限的安装程序 |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | 无需安装，直接运行 |

需要 Windows 10 或 11（使用系统自带的 WebView2）。应用尚未进行数字签名，Windows 可能会显示 SmartScreen 警告：点击 **更多信息 → 仍要运行**。

## 使用方法

- 设置窗口有一个侧边菜单：**位置**、**按键**、**外观**、**鼠标**和**通用**。
- 在**位置**中可以看到显示器的缩略图。**拖动按键**进行摆放，**拖动四角**调整大小。按键会吸附到边缘和中心；按住 **Alt** 可自由摆放。方向键可微调位置。
- **在实际屏幕上调整**会使屏幕变暗，让你在按键实际出现的位置直接拖动和调整大小。按 Enter 或 Esc 结束。
- 使用同一修饰键的组合会合并显示：按住 `Ctrl` 后依次按 `K`、`E`，只显示一个组合。重复按同一个键时，键角会显示次数。
- 关闭窗口不会退出应用。它会留在系统托盘中，可以在那里**暂停**、打开设置或**退出**。

## 选项

- **按键：** 仅快捷键或输入的所有内容；单独显示哪些按键（Esc、Tab、F1–F12 和 Print Screen 默认开启；Enter、Backspace、方向键等可以开启）；键盘布局（自动、ABNT2 或美式）；同时显示几个组合以及显示多久
- **外观：** 立体或扁平按键、按键颜色和不透明度、文字颜色、大小写、Shift 和 Enter 等按键显示符号、名称或两者、大小、圆角、动画及其时长
- **鼠标：** 在点击处显示圆圈（颜色、大小和与点击位置的距离）、显示所按的鼠标键，以及 `Ctrl + 点击` 等快捷操作
- **通用：** 语言、随 Windows 启动、恢复默认设置

依赖布局的按键（例如巴西键盘的 **Ç**）会显示正确的字符，AltGr 也不会产生多余的 Ctrl。按键捕获不会影响重音字符（死键）的输入。

## 语言

应用支持 15 种语言：English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 和 Bahasa Indonesia。默认跟随系统语言，可在**通用**中更改。

## 开发

环境要求：[Node.js 22+](https://nodejs.org)、[Rust](https://rustup.rs)，Windows 上还需安装包含“使用 C++ 的桌面开发”的 [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)。

```bash
npm install
npm run app:dev     # 以自动重载方式启动应用
npm run app:build   # 在 src-tauri/target/release 中生成 .msi、-setup.exe 和 .exe
```

`npm run dev` 只在浏览器中打开界面，按键由页面自身模拟：无需编译 Rust 即可调整外观。

## 发布版本

1. 更新 `package.json`、`src-tauri/Cargo.toml` 和 `src-tauri/tauri.conf.json` 中的版本号。
2. 创建并推送标签：

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions 会构建 `.msi`、`-setup.exe` 和便携版 `.exe` 并附加到 Release。每次推送到 `main` 和每个拉取请求也会构建安装程序，可在 *Actions → 运行 → Artifacts* 中获取。

## 许可证

MIT
