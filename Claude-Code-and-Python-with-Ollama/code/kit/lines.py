"""The model gives a number, we have the text."""


class Lines:
    def __init__(self, lines, first=1):
        self.lines = [
            " ".join(line.split()) for line in lines
        ]
        self.first = first

    def __str__(self):
        """What the model sees."""
        return "\n".join(
            f"{n}. {line}"
            for n, line in enumerate(self.lines, self.first)
        )

    def get(self, number):
        """The real line, or None if the number is invented."""
        place = number - self.first
        if 0 <= place < len(self.lines):
            return self.lines[place]
        return None

    def parts(self, size, overlap=0):
        """Cut into pieces that keep the original numbers."""
        start = 0
        while True:
            piece = self.lines[start : start + size]
            yield Lines(piece, self.first + start)
            if start + size >= len(self.lines):
                return
            start += size - overlap
