# test_server.py
import os, shutil
from server import add_note, list_notes

def setup_module():
    if os.path.exists("notes"):
        shutil.rmtree("notes")

def test_add_and_list():
    result = add_note("test-note", "hello world")
    assert "Saved" in result
    assert "test-note" in list_notes()
