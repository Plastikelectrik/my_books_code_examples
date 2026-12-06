from pathlib import Path

project = Path("demo_project")
project.mkdir(exist_ok=True)
(project / "good.py").write_text("# SPDX-License-Identifier: MIT\n")
(project / "bad.py").write_text("import pygame\n")

for path in sorted(project.glob("*.py")):
    head = path.read_text(encoding="utf-8").splitlines()[:3]
    if path.name != "main.py" and not any(
            "SPDX-License-Identifier" in line for line in head):
        print("missing license header:", path.name)
