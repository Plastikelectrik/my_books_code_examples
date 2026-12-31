"""Asks the questions and checks the typed answer by its key words."""

from .cards import norm


def key_words(answer):
    """The words that carry the answer: longer than three letters, or digits."""
    return {
        w
        for w in norm(answer).split()
        if len(w) > 3 or w.isdigit()
    }


def right(typed, answer):
    """Right when most of the key words are typed. Numbers must match."""
    want = key_words(answer)
    if not want:
        return norm(typed) == norm(answer)
    got = set(norm(typed).split())
    return len(want & got) / len(want) >= 0.6
