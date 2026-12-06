import json
import zipfile

with zipfile.ZipFile("caves.zip", "w") as pack:
    pack.writestr("manifest.json", json.dumps({
        "name": "Crystal Caves", "author": "mira-draws",
        "license": "CC-BY-4.0", "levels": ["cave1.txt"]}))
    pack.writestr("cave1.txt", "..P....L..E.\n000000000000\n")

with zipfile.ZipFile("caves.zip") as pack:
    manifest = json.loads(pack.read("manifest.json"))
    print(manifest["name"], "by", manifest["author"])
    for name in manifest["levels"]:
        text = pack.read(name).decode("utf-8")
        print(name, len(text.splitlines()), "rows")
