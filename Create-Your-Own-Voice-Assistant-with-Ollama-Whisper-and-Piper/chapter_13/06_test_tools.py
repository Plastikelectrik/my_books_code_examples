# test_tools.py
from tools import TOOLS

def test_all_tools():
    test_cases = {
        "get_time": {"timezone": "UTC"},
        "save_voice_note": {"content": "Test note from automated testing"},
    }
    for name, args in test_cases.items():
        try:
            result = TOOLS[name](**args)
            print(f"{name}: OK — {result}")
        except Exception as e:
            print(f"{name}: FAILED — {e}")

if __name__ == "__main__":
    test_all_tools()
