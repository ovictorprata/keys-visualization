# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · **Bahasa Indonesia**

Menampilkan tombol dan pintasan yang Anda tekan di layar, untuk rekaman layar, kelas, dan presentasi. Terinspirasi dari [keyviz](https://github.com/mulaRahul/keyviz) dan dibuat dari nol dengan fokus pada pengaturan visual: alih-alih mengetik koordinat X dan Y, Anda cukup **menyeret tombol** ke tempat yang diinginkan.

## Unduh

Klik berkas untuk mengunduh versi terbaru, atau lihat semua versi di [Releases](https://github.com/ovictorprata/keys-visualization/releases):

| Berkas | Untuk |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Penginstal Windows standar |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Penginstal yang tidak meminta izin administrator |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Langsung berjalan, tanpa instalasi |

Memerlukan Windows 10 atau 11 (menggunakan WebView2 yang sudah ada di sistem). Aplikasi belum ditandatangani secara digital, jadi Windows mungkin menampilkan peringatan SmartScreen: klik **Info selengkapnya → Tetap jalankan**.

## Cara pakai

- Jendela pengaturan memiliki menu samping berisi **Posisi**, **Tombol**, **Tampilan**, **Mouse**, dan **Umum**.
- Di **Posisi** Anda melihat miniatur monitor. **Seret tombol** untuk menempatkannya dan **tarik sudutnya** untuk mengubah ukuran. Tombol menempel ke tepi dan tengah; tahan **Alt** untuk menaruhnya dengan bebas. Tombol panah menyetel posisi dengan halus.
- **Atur di layar sebenarnya** meredupkan layar agar Anda bisa menyeret dan mengubah ukuran tombol tepat di tempat munculnya. Tekan Enter atau Esc untuk selesai.
- Kombinasi dengan pengubah yang sama tetap bersama: menahan `Ctrl` lalu menekan `K` dan `E` menampilkan satu kombinasi. Tombol yang diulang menampilkan penghitung di sudutnya.
- Menutup jendela tidak menutup aplikasi. Aplikasi tetap di baki sistem, tempat Anda bisa **menjeda**, membuka pengaturan, atau **keluar**.

## Opsi

- **Tombol:** hanya pintasan atau semua yang Anda ketik; tombol mana yang tampil sendiri (Esc, Tab, F1–F12, dan Print Screen aktif secara bawaan; Enter, Backspace, panah, dan lainnya bisa diaktifkan); tata letak keyboard (otomatis, ABNT2, atau AS); berapa kombinasi yang terlihat dan berapa lama
- **Tampilan:** tombol timbul atau datar, warna dan opasitas tombol, warna teks, huruf besar/kecil, simbol, nama, atau keduanya untuk tombol seperti Shift dan Enter, ukuran, sudut, animasi, dan durasinya
- **Mouse:** lingkaran di tempat Anda mengklik (warna, ukuran, dan jarak dari klik), tombol yang dipakai, dan pintasan seperti `Ctrl + Klik`
- **Umum:** bahasa, mulai bersama Windows, dan kembalikan ke bawaan

Tombol yang bergantung pada tata letak, seperti **Ç** pada keyboard Brasil, menampilkan karakter yang benar, dan AltGr tidak menghasilkan Ctrl palsu. Penangkapan tombol tidak mengganggu aksen (dead key).

## Bahasa

Aplikasi tersedia dalam 15 bahasa: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文, dan Bahasa Indonesia. Secara bawaan mengikuti bahasa sistem; Anda bisa mengubahnya di **Umum**.

## Pengembangan

Kebutuhan: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs), dan di Windows [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) dengan "Desktop development with C++".

```bash
npm install
npm run app:dev     # membuka aplikasi dengan muat ulang otomatis
npm run app:build   # membuat .msi, -setup.exe, dan .exe di src-tauri/target/release
```

`npm run dev` hanya membuka antarmuka di peramban, dengan tombol yang disimulasikan oleh halaman itu sendiri: praktis untuk mengerjakan tampilan tanpa mengompilasi Rust.

## Menerbitkan versi

1. Perbarui versi di `package.json`, `src-tauri/Cargo.toml`, dan `src-tauri/tauri.conf.json`.
2. Buat dan kirim tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions membuat `.msi`, `-setup.exe`, dan `.exe` portabel lalu melampirkannya ke rilis. Setiap push ke `main` dan setiap pull request juga membuat penginstal, tersedia di *Actions → eksekusi → Artifacts*.

## Lisensi

MIT
