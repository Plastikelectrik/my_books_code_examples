# Book: Port Anything to Rust — Example 84
import re
import unicodedata

def slug_title(title: str, sep: str = "-") -> str:
    norm = unicodedata.normalize("NFKD", title)
    plain = "".join(
        c for c in norm if not unicodedata.combining(c))
    words = re.split(r"[^\w]+", plain.lower())
    return sep.join(w for w in words if w)
