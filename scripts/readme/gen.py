"""Gera o README em inglês e as traduções em docs/i18n a partir de um modelo único.

Uso: python scripts/readme/gen.py   (textos em scripts/readme/strings.json)
"""
import json
import os
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "..")
LANGS = json.load(open(os.path.join(os.path.dirname(__file__), "strings.json"), encoding="utf8"))
ORDER = ["en", "pt-BR", "es", "fr", "de", "it", "nl", "pl", "ru", "uk", "tr", "ja", "ko", "zh-CN", "id"]
NAMES = {
    "en": "English", "pt-BR": "Português (Brasil)", "es": "Español", "fr": "Français", "de": "Deutsch",
    "it": "Italiano", "nl": "Nederlands", "pl": "Polski", "ru": "Русский", "uk": "Українська",
    "tr": "Türkçe", "ja": "日本語", "ko": "한국어", "zh-CN": "简体中文", "id": "Bahasa Indonesia",
}


def link(code, current):
    if code == current:
        return f"**{NAMES[code]}**"
    if current == "en":
        path = "README.md" if code == "en" else f"docs/i18n/README.{code}.md"
    else:
        path = "../../README.md" if code == "en" else f"README.{code}.md"
    return f"[{NAMES[code]}]({path})"


def render(code):
    s = LANGS[code]
    bar = " · ".join(link(c, code) for c in ORDER)
    releases = "https://github.com/ovictorprata/keys-visualization/releases"
    latest = releases + "/latest/download"
    usage = "\n".join(f"- {u}" for u in s["usage"])
    options = "\n".join(f"- {o}" for o in s["options"])
    steps = "\n".join(f"{i}. {t}" for i, t in enumerate(s["release_steps"], 1))
    return f"""# Keys Visualization

{bar}

{s["intro"]}

## {s["h_download"]}

{s["download_intro"].replace("{releases}", releases)}

| {s["th_file"]} | {s["th_for"]} |
| --- | --- |
| [`KeysVisualization.msi`]({latest}/KeysVisualization.msi) | {s["row_msi"]} |
| [`KeysVisualization-Setup.exe`]({latest}/KeysVisualization-Setup.exe) | {s["row_setup"]} |
| [`KeysVisualization-Portable.exe`]({latest}/KeysVisualization-Portable.exe) | {s["row_portable"]} |

{s["requirements"]}

## {s["h_usage"]}

{usage}

## {s["h_options"]}

{options}

{s["layout_note"]}

## {s["h_languages"]}

{s["languages_text"]}

## {s["h_dev"]}

{s["dev_prereq"]}

```bash
npm install
npm run app:dev     # {s["c_dev"]}
npm run app:build   # {s["c_build"]}
```

{s["dev_browser"]}

## {s["h_release"]}

{steps}

```bash
git tag v0.2.0
git push origin v0.2.0
```

{s["ci_note"]}

## {s["h_license"]}

MIT
"""


os.makedirs(os.path.join(ROOT, "docs", "i18n"), exist_ok=True)
for code in ORDER:
    path = os.path.join(ROOT, "README.md") if code == "en" else os.path.join(ROOT, "docs", "i18n", f"README.{code}.md")
    with open(path, "w", encoding="utf8") as f:
        f.write(render(code))
print("ok", len(ORDER))
