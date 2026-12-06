import json
import zipfile

MAX_LEVEL_BYTES = 50_000


def check_pack(path):
    with zipfile.ZipFile(path) as pack:
        names = set(pack.namelist())
        if "manifest.json" not in names:
            return ["no manifest.json"]
        manifest = json.loads(pack.read("manifest.json"))
        problems = []
        for key in ("name", "author", "license", "levels"):
            if key not in manifest:
                problems.append(f"manifest has no {key!r}")
        for level in manifest.get("levels", []):
            if "/" in level or level not in names:
                problems.append(f"bad level entry {level!r}")
            elif pack.getinfo(level).file_size > MAX_LEVEL_BYTES:
                problems.append(f"{level} is too large")
        return problems


with zipfile.ZipFile("odd.zip", "w") as pack:
    pack.writestr("manifest.json", json.dumps(
        {"name": "Odd", "levels": ["../evil.txt", "big.txt"]}))
    pack.writestr("big.txt", "." * 60_000)
for problem in check_pack("odd.zip"):
    print(problem)
