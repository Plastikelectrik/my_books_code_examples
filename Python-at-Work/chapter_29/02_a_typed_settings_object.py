import os
import tomllib
from dataclasses import dataclass

@dataclass(frozen=True)
class Settings:
    week_folder: str
    recipients: list[str]
    test_mode: bool
    smtp_host: str
    smtp_port: int
    smtp_password: str

def load_settings(path="config.toml") -> Settings:
    with open(path, "rb") as f:
        cfg = tomllib.load(f)
    password = os.environ.get("SMTP_PASSWORD")
    if password is None:
        raise RuntimeError("SMTP_PASSWORD is not set")
    return Settings(
        week_folder=cfg["report"]["week_folder"],
        recipients=cfg["report"]["recipients"],
        test_mode=cfg["report"].get("test_mode", True),
        smtp_host=cfg["smtp"]["host"],
        smtp_port=cfg["smtp"]["port"],
        smtp_password=password,
    )

os.environ["SMTP_PASSWORD"] = "demo-only"
settings = load_settings()
print(settings.smtp_host, settings.test_mode)
