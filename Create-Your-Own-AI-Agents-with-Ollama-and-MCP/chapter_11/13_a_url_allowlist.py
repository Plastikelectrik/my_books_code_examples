from urllib.parse import urlparse

ALLOWED_DOMAINS = {"en.wikipedia.org", "docs.python.org"}

def fetch_page_restricted(url, max_chars=3000):
    domain = urlparse(url).netloc
    if domain not in ALLOWED_DOMAINS:
        return f"Error: {domain} is not an allowed domain"
    return fetch_page(url, max_chars)
