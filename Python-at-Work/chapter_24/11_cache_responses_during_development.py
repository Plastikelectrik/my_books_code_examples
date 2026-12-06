import json
from pathlib import Path

def cached_json(session, url, cache_dir=Path(".cache")):
    cache_dir.mkdir(exist_ok=True)
    key = cache_dir / (url.replace("/", "_")[-150:] + ".json")
    if key.exists():
        return json.loads(key.read_text(encoding="utf-8"))
    r = session.get(url, timeout=10)
    r.raise_for_status()
    key.write_text(r.text, encoding="utf-8")
    return r.json()
