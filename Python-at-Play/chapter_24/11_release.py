# release.py - test, check, build, and package Lantern Run
import hashlib
import platform
import shutil
import subprocess
import sys
import tomllib
from pathlib import Path

from check_level import check_level

ROOT = Path(__file__).parent


def step(title):
    print(f"\n=== {title} ===")


def run(*command):
    print("$", " ".join(command))
    if subprocess.run(command, cwd=ROOT).returncode != 0:
        sys.exit(f"FAILED: {' '.join(command)}")


def main():
    project = tomllib.loads((ROOT / "pyproject.toml").read_text())
    version = project["project"]["version"]
    system = platform.system().lower()
    print(f"Releasing Lantern Run {version} for {system}")

    step("1. Tests")
    run(sys.executable, "-m", "pytest", "-q")

    step("2. Levels")
    for path in sorted((ROOT / "assets" / "levels").glob("*.txt")):
        problems = check_level(path.read_text(encoding="utf-8"))
        if problems:
            sys.exit(f"{path.name}: {problems}")
        print(f"{path.name}: OK")

    step("3. Build")
    separator = ";" if system == "windows" else ":"
    run(sys.executable, "-m", "PyInstaller", "--noconfirm",
        "--name", "LanternRun", "--windowed",
        "--add-data", f"assets{separator}assets", "main.py")

    step("4. Package")
    for name in ("README.md", "LICENSE"):
        shutil.copy(ROOT / name, ROOT / "dist" / "LanternRun")
    base = ROOT / "release" / f"LanternRun-{version}-{system}"
    archive = Path(shutil.make_archive(str(base), "zip",
                                       ROOT / "dist", "LanternRun"))
    digest = hashlib.sha256(archive.read_bytes()).hexdigest()
    Path(f"{archive}.sha256").write_text(f"{digest}  {archive.name}\n")
    print(f"Created {archive.name}\nSHA-256 {digest}")


if __name__ == "__main__":
    main()
