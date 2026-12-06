# test_storage.py - saving must never lose or crash
from storage import DEFAULTS, SaveFile


def test_first_run_uses_defaults(tmp_path):
    save = SaveFile(tmp_path / "save.json")
    assert save.data == DEFAULTS


def test_settings_survive_save_and_load(tmp_path):
    path = tmp_path / "save.json"
    save = SaveFile(path)
    save.settings["shake"] = False
    save.data["best_time"] = 41.3
    save.save()
    again = SaveFile(path)
    assert again.settings["shake"] is False
    assert again.data["best_time"] == 41.3


def test_damaged_file_is_set_aside(tmp_path):
    path = tmp_path / "save.json"
    path.write_text("{ broken", encoding="utf-8")
    save = SaveFile(path)
    assert save.data == DEFAULTS
    assert (tmp_path / "save.damaged").exists()


def test_no_temporary_file_is_left_behind(tmp_path):
    save = SaveFile(tmp_path / "save.json")
    save.save()
    assert sorted(p.name for p in tmp_path.iterdir()) == ["save.json"]
