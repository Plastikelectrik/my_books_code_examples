"""python -m ticket_router FILE : one queue per ticket line."""

import sys
from pathlib import Path

from kit.model import Local

from .router import route

if __name__ == "__main__":
    model = Local()
    lines = Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()
    for line in lines:
        if not line.strip():
            continue
        queue, reason = route(line, model)
        print(f"{queue:10} {line}" + (f"  ({reason})" if reason else ""))
