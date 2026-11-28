# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · **Türkçe** · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Bastığınız tuşları ve kısayolları ekranda gösterir; ekran kayıtları, dersler ve sunumlar için. [keyviz](https://github.com/mulaRahul/keyviz)'den esinlenildi ve görsel ayara odaklanarak sıfırdan yazıldı: X ve Y koordinatları yazmak yerine **tuşları sürükleyerek** görünmelerini istediğiniz yere koyarsınız.

## İndir

En son sürümü indirmek için bir dosyaya tıklayın veya tüm sürümleri [Releases](https://github.com/ovictorprata/keys-visualization/releases) sayfasında görün:

| Dosya | Kimin için |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Standart Windows yükleyicisi |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Yönetici izni istemeyen yükleyici |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Kurulum yapmadan doğrudan çalışır |

Windows 10 veya 11 gerektirir (sistemle gelen WebView2'yi kullanır). Uygulama henüz dijital olarak imzalı değildir; bu yüzden Windows SmartScreen uyarısı gösterebilir: **Ek bilgi → Yine de çalıştır**'a tıklayın.

## Kullanım

- Ayarlar penceresinde **Konum**, **Tuşlar**, **Görünüm**, **Fare** ve **Genel** bölümlerinden oluşan bir yan menü vardır.
- **Konum** bölümünde monitörünüzün küçük bir görüntüsü bulunur. Yerleştirmek için **tuşları sürükleyin**, boyutu değiştirmek için **köşelerden çekin**. Kenarlara ve merkeze hizalanırlar; serbestçe yerleştirmek için **Alt** tuşunu basılı tutun. Ok tuşları konumu hassas ayarlar.
- **Gerçek ekranda ayarla** ekranı karartır; böylece tuşları tam görünecekleri yerde sürükleyip boyutlandırabilirsiniz. Bitirmek için Enter veya Esc.
- Aynı değiştirici tuşla yapılan kombinasyonlar bir arada kalır: `Ctrl` basılıyken önce `K`, sonra `E` tuşuna basmak tek bir kombinasyon gösterir. Tekrarlanan tuşun köşesinde bir sayaç görünür.
- Pencereyi kapatmak uygulamayı kapatmaz. Sistem tepsisinde kalır; oradan **duraklatabilir**, ayarları açabilir veya **çıkabilirsiniz**.

## Seçenekler

- **Tuşlar:** yalnızca kısayollar ya da yazdığınız her şey; hangi tuşların tek başına görüneceği (Esc, Tab, F1–F12 ve Print Screen varsayılan olarak açık; Enter, Backspace, ok tuşları ve diğerleri açılabilir); klavye düzeni (otomatik, ABNT2 veya ABD); aynı anda kaç kombinasyonun ve ne kadar süre görüneceği
- **Görünüm:** kabartmalı veya düz tuşlar, tuş rengi ve opaklığı, metin rengi, büyük/küçük harf, Shift ve Enter gibi tuşlar için simge, ad veya ikisi, boyut, köşeler, animasyon ve süresi
- **Fare:** tıkladığınız yerde bir daire (renk, boyut ve tıklamaya uzaklık), hangi düğmenin kullanıldığı ve `Ctrl + Tıklama` gibi kısayollar
- **Genel:** dil, Windows ile başlatma ve varsayılanlara dönme

Brezilya klavyesindeki **Ç** gibi düzene bağlı tuşlar doğru karakteri gösterir ve AltGr hayalet bir Ctrl üretmez. Yakalama, aksanlı karakterleri (ölü tuşları) bozmaz.

## Diller

Uygulama 15 dilde kullanılabilir: English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 ve Bahasa Indonesia. Varsayılan olarak sistem dilini izler; **Genel** bölümünden değiştirebilirsiniz.

## Geliştirme

Gereksinimler: [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) ve Windows'ta "C++ ile masaüstü geliştirme" iş yüküyle [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/).

```bash
npm install
npm run app:dev     # uygulamayı otomatik yenilemeyle açar
npm run app:build   # src-tauri/target/release içinde .msi, -setup.exe ve .exe oluşturur
```

`npm run dev` yalnızca arayüzü tarayıcıda açar, tuşları sayfanın kendisi taklit eder: Rust derlemeden görünüm üzerinde çalışmak için kullanışlıdır.

## Sürüm yayınlama

1. `package.json`, `src-tauri/Cargo.toml` ve `src-tauri/tauri.conf.json` dosyalarındaki sürümü güncelleyin.
2. Etiketi oluşturup gönderin:

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions `.msi`, `-setup.exe` ve taşınabilir `.exe` dosyalarını oluşturup sürüme ekler. `main` dalına yapılan her push ve her pull request de yükleyicileri oluşturur; *Actions → çalıştırma → Artifacts* altında bulunur.

## Lisans

MIT
