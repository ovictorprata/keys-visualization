# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Muestra en pantalla las teclas y atajos que pulsas, para grabaciones de pantalla, clases y presentaciones. Inspirado en [keyviz](https://github.com/mulaRahul/keyviz) y hecho desde cero con foco en la configuración visual: en lugar de escribir coordenadas X e Y, **arrastras las teclas** adonde quieras que aparezcan.

## Descargar

Haz clic en un archivo para descargar la última versión, o mira todas las versiones en [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| Archivo | Para quién |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Instalador estándar de Windows |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Instalador que no pide permisos de administrador |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Se ejecuta directamente, sin instalar |

Requiere Windows 10 u 11 (usa WebView2, que ya viene con el sistema). La aplicación aún no tiene firma digital, así que Windows puede mostrar el aviso de SmartScreen: haz clic en **Más información → Ejecutar de todas formas**.

## Cómo usarlo

- La ventana de configuración tiene un menú lateral con **Posición**, **Teclas**, **Apariencia**, **Ratón** y **General**.
- En **Posición** ves una miniatura de tu monitor. **Arrastra las teclas** para colocarlas y **tira de las esquinas** para cambiar su tamaño. Se ajustan a los bordes y al centro; mantén **Alt** para colocarlas libremente. Las flechas del teclado afinan la posición.
- **Ajustar en la pantalla real** oscurece la pantalla para que arrastres y redimensiones las teclas justo donde aparecerán. Enter o Esc terminan.
- Las combinaciones con el mismo modificador quedan juntas: mantener `Ctrl` y pulsar `K` y luego `E` muestra una sola combinación. Repetir una tecla muestra un contador en su esquina.
- Cerrar la ventana no cierra la aplicación. Sigue en la bandeja del sistema, donde puedes **pausarla**, abrir la configuración o **salir**.

## Opciones

- **Teclas:** solo atajos o todo lo que escribes; qué teclas aparecen solas (Esc, Tab, F1–F12 e Impr Pant vienen activadas; Enter, Retroceso, flechas y otras se pueden activar); distribución del teclado (automática, ABNT2 o estadounidense); cuántas combinaciones quedan visibles y durante cuánto tiempo
- **Apariencia:** teclas en relieve o planas, color y opacidad de la tecla, color del texto, mayúsculas/minúsculas, símbolo, nombre o ambos en teclas como Shift y Enter, tamaño, esquinas, animación y su duración
- **Ratón:** círculo donde haces clic (color, tamaño y distancia del clic), qué botón se usó y atajos como `Ctrl + Clic`
- **General:** idioma, iniciar con Windows y restablecer valores

Las teclas que dependen de la distribución, como la **Ç** brasileña, muestran el carácter correcto, y AltGr no genera un Ctrl fantasma. La captura no interfiere con los acentos (teclas muertas).

## Idiomas

La aplicación está disponible en 15 idiomas: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 y Bahasa Indonesia. Por defecto sigue el idioma del sistema; puedes cambiarlo en **General**.

## Desarrollo

Requisitos: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) y, en Windows, [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) con "Desarrollo para el escritorio con C++".

```bash
npm install
npm run app:dev     # abre la aplicación con recarga automática
npm run app:build   # genera el .msi, el -setup.exe y el .exe en src-tauri/target/release
```

`npm run dev` abre solo la interfaz en el navegador, con teclas simuladas por la propia página: útil para trabajar en el aspecto sin compilar Rust.

## Publicar una versión

1. Actualiza la versión en `package.json`, `src-tauri/Cargo.toml` y `src-tauri/tauri.conf.json`.
2. Crea y envía la etiqueta:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions genera el `.msi`, el `-setup.exe` y el `.exe` portátil y los adjunta a la release. Cada push a `main` y cada pull request también generan los instaladores, disponibles en *Actions → ejecución → Artifacts*.

## Licencia

MIT
