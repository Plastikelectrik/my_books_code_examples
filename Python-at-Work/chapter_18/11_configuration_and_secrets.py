import os

api_key = os.environ.get("BRIGHTLINE_API_KEY")
if not api_key:
    print("Set BRIGHTLINE_API_KEY before running.")
