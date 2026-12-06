import sys
from pathlib import Path


def resource_path(*parts):
    """Path to a bundled file, from source or from a package."""
    base = getattr(sys, "_MEIPASS", None)
    root = Path(base) if base else Path(__file__).parent
    return root.joinpath(*parts)


print(resource_path("assets", "images", "hero_sheet.png").name)
