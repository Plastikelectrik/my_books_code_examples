"""From an .eml file to clean text and facts. No model here."""

import re
from dataclasses import dataclass, field
from email import message_from_bytes, policy
from email.utils import parseaddr
from html.parser import HTMLParser

SKIP = {"script", "style", "head", "title"}
BLOCKS = {"p", "br", "div", "li", "tr", "h1", "h2", "h3"}


class Page(HTMLParser):
    """The text and the links of an HTML message."""

    def __init__(self):
        super().__init__()
        self.text, self.links = "", []
        self.skip, self.link = 0, None

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
        if tag in BLOCKS:
            self.text += "\n"
        if tag == "a":
            self.link = [dict(attrs).get("href") or "", ""]

    def handle_endtag(self, tag):
        if tag in SKIP and self.skip:
            self.skip -= 1
        if tag == "a" and self.link:
            self.links.append(tuple(self.link))
            self.link = None

    def handle_data(self, data):
        if self.skip:
            return
        self.text += re.sub(r"\s+", " ", data)
        if self.link:
            self.link[1] += data


@dataclass
class Mail:
    sender: str
    address: str
    subject: str
    day: str
    lines: list[str]
    newsletter: bool = False
    files: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)


def domain(text):
    """example.com, from an address or from a link."""
    text = text.strip().lower().split("@")[-1]
    found = re.search(
        r"(?://|^)([\w-]+(?:\.[\w-]+)+)", text
    )
    return (
        ".".join(found[1].split(".")[-2:]) if found else ""
    )


def read_mail(data):
    m = message_from_bytes(data, policy=policy.default)
    name, address = parseaddr(str(m["from"] or ""))
    part = m.get_body(("plain", "html"))
    text = part.get_content() if part else ""
    links = []
    if part and part.get_content_type() == "text/html":
        page = Page()
        page.feed(text)
        text, links = page.text, page.links
    lines = []
    for line in text.splitlines():
        line = " ".join(line.split())
        if re.match(r"On .+ wrote:$", line) or line == "--":
            break  # the old message, or the signature
        if line and not line.startswith(">"):
            lines.append(line)
    warnings = []
    for href, shown in links:
        if domain(shown) and domain(shown) != domain(href):
            warnings.append(
                f"a link says {domain(shown)} and "
                f"goes to {domain(href)}"
            )
    if domain(name) and domain(name) != domain(address):
        warnings.append(
            f"the name says {domain(name)} and the "
            f"address is from {domain(address)}"
        )
    answer = parseaddr(str(m["reply-to"] or ""))[1]
    if answer and domain(answer) != domain(address):
        warnings.append(
            f"the answer goes to {domain(answer)}"
        )
    when = m["date"]
    return Mail(
        sender=name or address,
        address=address,
        subject=str(m["subject"] or "(no subject)"),
        day=f"{when.datetime:%d %b}" if when else "",
        lines=lines,
        warnings=warnings,
        newsletter=m["list-unsubscribe"] is not None,
        files=[
            a.get_filename() or "?"
            for a in m.iter_attachments()
        ],
    )
