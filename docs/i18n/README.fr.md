# Keys Visualization

[English](../../README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [Bahasa Indonesia](README.id.md)

Affiche à l’écran les touches et raccourcis que vous utilisez, pour les enregistrements d’écran, les cours et les présentations. Inspiré de [keyviz](https://github.com/mulaRahul/keyviz) et créé de zéro avec un accent sur la configuration visuelle : au lieu de saisir des coordonnées X et Y, vous **faites glisser les touches** là où vous voulez qu’elles apparaissent.

## Télécharger

Cliquez sur un fichier pour télécharger la dernière version, ou consultez toutes les versions dans [Releases](https://github.com/ovictorprata/keys-visualization/releases) :

| Fichier | Pour qui |
| --- | --- |
| [`KeysVisualization.msi`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization.msi) | Installateur Windows standard |
| [`KeysVisualization-Setup.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Setup.exe) | Installateur qui ne demande pas les droits d’administrateur |
| [`KeysVisualization-Portable.exe`](https://github.com/ovictorprata/keys-visualization/releases/latest/download/KeysVisualization-Portable.exe) | Se lance directement, sans installation |

Nécessite Windows 10 ou 11 (utilise WebView2, fourni avec le système). L’application n’est pas encore signée numériquement, Windows peut donc afficher un avertissement SmartScreen : cliquez sur **Informations complémentaires → Exécuter quand même**.

## Utilisation

- La fenêtre des paramètres a un menu latéral avec **Position**, **Touches**, **Apparence**, **Souris** et **Général**.
- Dans **Position**, vous voyez une miniature de votre écran. **Faites glisser les touches** pour les placer et **tirez sur les coins** pour les redimensionner. Elles s’alignent sur les bords et le centre ; maintenez **Alt** pour les placer librement. Les flèches du clavier affinent la position.
- **Ajuster sur l’écran réel** assombrit l’écran pour que vous déplaciez et redimensionniez les touches exactement là où elles apparaîtront. Entrée ou Échap pour terminer.
- Les combinaisons avec le même modificateur restent ensemble : maintenir `Ctrl` puis appuyer sur `K` et `E` affiche une seule combinaison. Répéter une touche affiche un compteur dans son coin.
- Fermer la fenêtre ne quitte pas l’application. Elle reste dans la zone de notification, où vous pouvez la **mettre en pause**, ouvrir les paramètres ou **quitter**.

## Options

- **Touches :** raccourcis seulement ou tout ce que vous tapez ; quelles touches s’affichent seules (Échap, Tab, F1–F12 et Impr. écran sont activées par défaut ; Entrée, Retour arrière, flèches et autres peuvent être activées) ; disposition du clavier (automatique, ABNT2 ou américaine) ; combien de combinaisons restent visibles et pendant combien de temps
- **Apparence :** touches en relief ou plates, couleur et opacité de la touche, couleur du texte, casse, symbole, nom ou les deux pour des touches comme Maj et Entrée, taille, coins, animation et sa durée
- **Souris :** un cercle là où vous cliquez (couleur, taille et écart par rapport au clic), le bouton utilisé et des raccourcis comme `Ctrl + Clic`
- **Général :** langue, lancement avec Windows et valeurs par défaut

Les touches qui dépendent de la disposition, comme le **Ç** brésilien, affichent le bon caractère, et AltGr ne produit pas de Ctrl fantôme. La capture n’interfère pas avec les accents (touches mortes).

## Langues

L’application est disponible en 15 langues : English, Português (Brasil), Español, Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, 日本語, 한국어, 简体中文 et Bahasa Indonesia. Elle suit la langue du système par défaut ; vous pouvez la changer dans **Général**.

## Développement

Prérequis : [Node.js 22+](https://nodejs.org), [Rust](https://rustup.rs) et, sous Windows, [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) avec « Développement Desktop en C++ ».

```bash
npm install
npm run app:dev     # ouvre l’application avec rechargement automatique
npm run app:build   # génère le .msi, le -setup.exe et le .exe dans src-tauri/target/release
```

`npm run dev` ouvre seulement l’interface dans le navigateur, avec des touches simulées par la page : pratique pour travailler le visuel sans compiler Rust.

## Publier une version

1. Mettez à jour la version dans `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json`.
2. Créez et envoyez le tag :

```bash
git tag v0.2.0
git push origin v0.2.0
```

GitHub Actions génère le `.msi`, le `-setup.exe` et le `.exe` portable et les joint à la release. Chaque push sur `main` et chaque pull request génèrent aussi les installateurs, disponibles dans *Actions → exécution → Artifacts*.

## Licence

MIT
