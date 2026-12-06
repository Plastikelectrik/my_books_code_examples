from pathlib import Path

import pytest

from check_level import check_level

LEVEL_FILES = sorted(Path("assets/levels").glob("*.txt"))


@pytest.mark.parametrize("path", LEVEL_FILES, ids=lambda p: p.name)
def test_level_has_no_problems(path):
    assert check_level(path.read_text(encoding="utf-8")) == []
