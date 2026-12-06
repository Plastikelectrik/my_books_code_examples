from urllib.robotparser import RobotFileParser
from urllib.parse import urlparse

def can_fetch(url):
    parsed = urlparse(url)
    robots_url = f"{parsed.scheme}://{parsed.netloc}/robots.txt"
    rp = RobotFileParser()
    rp.set_url(robots_url)
    try:
        rp.read()
        return rp.can_fetch("PersonalAgent/1.0", url)
    except Exception:
        return True  # fail open if robots.txt is unreachable
