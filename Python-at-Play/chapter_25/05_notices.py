# notices.py - collect third-party license notices
from importlib.metadata import PackageNotFoundError, distribution
from pathlib import Path

DEPENDENCIES = ["pygame-ce"]


def license_of(dist):
    meta = dist.metadata
    expression = meta.get("License-Expression")
    if expression:
        return expression
    classifiers = [c.split(" :: ")[-1]
                   for c in meta.get_all("Classifier") or []
                   if c.startswith("License ::")]
    return meta.get("License") or ", ".join(classifiers) or "UNKNOWN"


def license_texts(dist):
    texts = []
    for file in dist.files or []:
        if file.name.upper().startswith(("LICENSE", "COPYING")):
            texts.append(file.read_text(encoding="utf-8"))
    return texts


def main(output="THIRD_PARTY_NOTICES.txt"):
    intro = "Lantern Run includes the following third-party software."
    parts = [intro, ""]
    for name in DEPENDENCIES:
        try:
            dist = distribution(name)
        except PackageNotFoundError:
            parts.append(f"{name}: NOT INSTALLED")
            continue
        version = dist.version
        homepage = dist.metadata.get("Home-page") or ""
        parts.append(f"== {name} {version} ==")
        parts.append(f"License: {license_of(dist)}")
        if homepage:
            parts.append(f"Website: {homepage}")
        parts.extend(license_texts(dist))
        parts.append("")
    Path(output).write_text("\n".join(parts), encoding="utf-8")
    print("\n".join(parts[:4]))


if __name__ == "__main__":
    main()
