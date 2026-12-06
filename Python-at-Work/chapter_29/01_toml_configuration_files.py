import tomllib
from pathlib import Path

Path("config.toml").write_text("""
[report]
week_folder = "weekly"
recipients = ["maya@brightline.example",
              "tom@brightline.example"]
test_mode = true

[smtp]
host = "smtp.brightline.example"
port = 587
""", encoding="utf-8")

with open("config.toml", "rb") as f:
    config = tomllib.load(f)

print(config["report"]["recipients"][0])
print(config["smtp"]["port"] + 1)
