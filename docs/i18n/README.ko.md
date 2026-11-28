# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · **한국어** · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

누르는 키와 단축키를 화면에 표시합니다. 화면 녹화, 수업, 발표에 활용하세요. [keyviz](https://github.com/mulaRahul/keyviz)에서 영감을 받아 시각적인 설정에 중점을 두고 처음부터 만들었습니다. X, Y 좌표를 입력하는 대신 **키를 끌어서** 원하는 위치에 놓으면 됩니다.

## 다운로드

파일을 클릭하면 최신 버전을 내려받습니다. 모든 버전은 [Releases](https://github.com/ovictorprata/keys-visualization/releases)에서 볼 수 있습니다.

| 파일 | 용도 |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | 표준 Windows 설치 프로그램 |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | 관리자 권한이 필요 없는 설치 프로그램 |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | 설치 없이 바로 실행 |

Windows 10 또는 11이 필요합니다(시스템에 포함된 WebView2 사용). 아직 디지털 서명이 없어 SmartScreen 경고가 나타날 수 있습니다. **추가 정보 → 실행**을 클릭하세요.

## 사용 방법

- 설정 창에는 **위치**, **키**, **모양**, **마우스**, **일반** 메뉴가 옆에 있습니다.
- **위치**에서는 모니터의 축소 화면을 볼 수 있습니다. **키를 끌어** 배치하고 **모서리를 당겨** 크기를 바꾸세요. 가장자리와 가운데에 맞춰지며, **Alt**를 누르고 있으면 자유롭게 놓을 수 있습니다. 화살표 키로 위치를 미세 조정할 수 있습니다.
- **실제 화면에서 조정**을 누르면 화면이 어두워지고, 키가 나타날 바로 그 자리에서 끌고 크기를 바꿀 수 있습니다. Enter 또는 Esc로 마칩니다.
- 같은 보조 키로 누른 조합은 함께 묶입니다. `Ctrl`을 누른 채 `K`, 이어서 `E`를 누르면 하나의 조합으로 표시됩니다. 같은 키를 반복하면 키 모서리에 횟수가 표시됩니다.
- 창을 닫아도 앱은 종료되지 않습니다. 시스템 트레이에 남아 있으며, 거기서 **일시 정지**, 설정 열기, **종료**를 할 수 있습니다.

## 옵션

- **키:** 단축키만 또는 입력하는 모든 것, 단독으로 표시할 키(Esc, Tab, F1~F12, Print Screen은 기본으로 켜짐. Enter, Backspace, 화살표 키 등은 켤 수 있음), 키보드 배열(자동, ABNT2, 미국식), 동시에 표시할 조합 수와 표시 시간
- **모양:** 입체 또는 평면 키, 키 색상과 불투명도, 글자 색상, 대소문자, Shift와 Enter 같은 키의 기호·이름·둘 다, 크기, 모서리, 애니메이션과 길이
- **마우스:** 클릭한 위치의 원(색상, 크기, 클릭 위치와의 간격), 누른 버튼 표시, `Ctrl + 클릭` 같은 단축키
- **일반:** 언어, Windows 시작 시 실행, 기본값 복원

브라질 배열의 **Ç**처럼 배열에 따라 달라지는 키도 올바른 문자로 표시되며, AltGr이 가짜 Ctrl을 만들지 않습니다. 키 캡처는 악센트 입력(데드 키)을 방해하지 않습니다.

## 언어

앱은 15개 언어를 지원합니다: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文, Bahasa Indonesia. 기본적으로 시스템 언어를 따르며 **일반**에서 바꿀 수 있습니다.

## 개발

필요 항목: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs), Windows에서는 "C++를 사용한 데스크톱 개발"이 포함된 [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/).

```bash
npm install
npm run app:dev     # 자동 새로 고침으로 앱 실행
npm run app:build   # src-tauri/target/release에 .msi, -setup.exe, .exe 생성
```

`npm run dev`는 브라우저에서 인터페이스만 열고 키 입력은 페이지가 직접 흉내 냅니다. Rust를 컴파일하지 않고 화면을 다듬을 때 편리합니다.

## 버전 배포

1. `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json`의 버전을 업데이트합니다.
2. 태그를 만들고 푸시합니다:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions가 `.msi`, `-setup.exe`, 포터블 `.exe`를 빌드해 릴리스에 첨부합니다. `main`에 푸시하거나 풀 리퀘스트를 열 때마다 설치 프로그램이 빌드되며 *Actions → 실행 → Artifacts*에서 받을 수 있습니다.

## 라이선스

MIT
