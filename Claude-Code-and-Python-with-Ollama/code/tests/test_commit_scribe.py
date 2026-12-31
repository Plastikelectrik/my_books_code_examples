import os
import shutil
import subprocess
from pathlib import Path

import pytest

from commit_scribe.__main__ import main
from commit_scribe.diff import (
    kind_by_rule,
    read_diff,
    secrets,
)
from commit_scribe.scribe import clean, problems, propose
from kit.model import Prepared, Trouble

HERE = Path(__file__).parent.parent
SAMPLES = HERE / "commit_scribe/samples"


def sample(name):
    return read_diff((SAMPLES / f"{name}.diff").read_text())


def draft(subject, kind="feat"):
    return {
        "before": "",
        "after": "",
        "kind": kind,
        "subject": subject,
    }


def test_a_diff_is_read():
    new, old = sample("02_export")
    assert (new.path, new.state) == (
        "notes/export.py",
        "new",
    )
    assert old.removed == ['ORDERS = ("add", "list")']


def test_a_line_with_dashes_is_content():
    text = (
        "diff --git a/x.sql b/x.sql\n--- a/x.sql\n"
        "+++ b/x.sql\n@@ -1 +1 @@\n--- a comment\n+x\n"
    )
    assert read_diff(text)[0].removed == ["-- a comment"]


@pytest.mark.parametrize(
    "line, stop",
    [
        ('password = "correct-horse"', True),
        ('"api_key": "7f3a9c21aa"', True),
        ("-----BEGIN RSA PRIVATE KEY-----", True),
        ('password = input("Password: ")', False),
        ('password = ""', False),
        ('password = os.environ["PASSWORD"]', False),
    ],
)
def test_what_is_a_secret(line, stop):
    files = read_diff(
        "diff --git a/x b/x\n" "@@ -0 +1 @@\n+" + line
    )
    assert bool(secrets(files)) == stop


def test_removing_a_secret_is_allowed():
    files = read_diff(
        "diff --git a/x b/x\n@@ -1 +0 @@\n"
        '-password = "correct-horse"'
    )
    assert secrets(files) == []


def test_the_files_decide_before_the_model():
    assert kind_by_rule(sample("06_readme")) == "docs"
    assert kind_by_rule(sample("07_tests")) == "test"
    assert kind_by_rule(sample("16_ci")) == "chore"
    assert kind_by_rule(sample("01_vat")) is None


def test_the_subject_is_cleaned():
    assert (
        clean("feat: Added a list.\nMore") == "add a list"
    )


def test_an_invented_name_is_a_doubt():
    files = sample("03_rename")
    assert problems("rename f to clean_name", files) == []
    assert problems("add load_user()", files) == [
        "load_user is not in the change"
    ]


def test_the_reason_reaches_the_model():
    model = Prepared(draft("fix the tax", "fix"))
    message, _ = propose(
        sample("01_vat"), model, "wrong tax"
    )
    assert message == "fix: fix the tax"
    assert (
        "REASON, said by the author: wrong tax"
        in model.asked[0][1]
    )


def test_a_secret_never_reaches_the_model(capsys):
    model = Prepared()
    assert (
        main(
            ["--diff", str(SAMPLES / "secret.diff")], model
        )
        == 2
    )
    assert model.asked == []
    assert "not-real" not in capsys.readouterr().out


def test_without_a_model_the_commit_continues():
    model = Prepared(Trouble("Ollama is not running."))
    assert (
        main(
            ["--diff", str(SAMPLES / "01_vat.diff")], model
        )
        == 0
    )


@pytest.fixture
def repository(tmp_path):
    def git(*args):
        env = {**os.environ, "TEN_PROJECTS": str(HERE)}
        return subprocess.run(
            [
                "git",
                "-c",
                "user.name=A",
                "-c",
                "user.email=a@b.c",
                *args,
            ],
            cwd=tmp_path,
            env=env,
            capture_output=True,
            text=True,
        )

    git("init")
    shutil.copy(
        HERE / "commit_scribe/hooks/pre-commit",
        tmp_path / ".git/hooks/pre-commit",
    )
    return tmp_path, git


def test_git_refuses_a_password(repository):
    folder, git = repository
    (folder / "a.py").write_text(
        'password = "correct-horse"\n'
    )
    git("add", ".")
    assert git("commit", "-m", "x").returncode != 0
    (folder / "a.py").write_text("password = ask()\n")
    git("add", ".")
    assert git("commit", "-m", "x").returncode == 0
