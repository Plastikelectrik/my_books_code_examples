from html.parser import HTMLParser

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text_parts = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip = True

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip = False

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.text_parts.append(data.strip())

def fetch_page(url, max_chars=3000):
    try:
        response = requests.get(url, timeout=10, headers={"User-Agent": "PersonalAgent/1.0"})
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        return f"Error fetching {url}: {e}"

    extractor = TextExtractor()
    extractor.feed(response.text)
    text = " ".join(extractor.text_parts)
    return text[:max_chars] + ("..." if len(text) > max_chars else "")
