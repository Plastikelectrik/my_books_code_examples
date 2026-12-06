# community.py - user levels, level packs, and translations
import json
import zipfile
from pathlib import Path

from settings import LEVELS
from storage import data_dir

USER_LEVELS = data_dir() / "levels"
LANG = Path(__file__).parent / "lang"


def discover_levels():
    """Return (title, author, loader) for every playable level."""
    found = []
    for path in sorted(LEVELS.glob("*.txt")):
        found.append((path.stem, "Lantern Pixel", path.read_text))
    USER_LEVELS.mkdir(parents=True, exist_ok=True)
    for path in sorted(USER_LEVELS.glob("*.txt")):
        found.append((path.stem, "you", path.read_text))
    for pack_path in sorted(USER_LEVELS.glob("*.zip")):
        try:
            found.extend(pack_levels(pack_path))
        except (zipfile.BadZipFile, ValueError, KeyError) as error:
            print(f"Skipping {pack_path.name}: {error}")
    return found


def pack_levels(pack_path):
    with zipfile.ZipFile(pack_path) as pack:
        manifest = json.loads(pack.read("manifest.json"))
    levels = []
    for name in manifest["levels"]:
        def loader(encoding="utf-8", name=name):
            with zipfile.ZipFile(pack_path) as pack:
                return pack.read(name).decode(encoding)
        title = f"{manifest['name']}: {Path(name).stem}"
        levels.append((title, manifest["author"], loader))
    return levels


class Translator:
    def __init__(self, language="en"):
        self.english = self.load("en")
        self.texts = self.load(language)

    def load(self, language):
        try:
            path = LANG / f"{language}.json"
            return json.loads(path.read_text(encoding="utf-8"))
        except (FileNotFoundError, ValueError):
            return {}

    def __call__(self, key, **values):
        text = self.texts.get(key) or self.english.get(key, key)
        return text.format(**values)
