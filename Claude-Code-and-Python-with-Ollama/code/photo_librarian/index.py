"""Search by meaning: each photograph is a vector made of its words."""

import json
import math
from pathlib import Path

import ollama

EMBED = "all-minilm"


def embed(texts):
    """The vectors of some texts, from a small model of Ollama."""
    reply = ollama.embed(model=EMBED, input=texts)
    return reply["embeddings"]


def describe(tags):
    return "A photograph with " + ", ".join(tags) + "."


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    size = math.sqrt(sum(x * x for x in a)) * math.sqrt(
        sum(y * y for y in b)
    )
    return dot / size if size else 0.0


def build(tagged, vectors):
    """tagged: {file name: [tags]}. Returns the index as a dict."""
    names = list(tagged)
    found = vectors([describe(tagged[n]) for n in names])
    return {
        n: {"tags": tagged[n], "vector": v}
        for n, v in zip(names, found)
    }


def search(query, index, vectors, top=3):
    """The photographs closest to the query.

    First the words of the query that the list knows (astronaut is
    person and space). Then the meaning, from the vectors, to break ties
    and to answer words the list does not know.
    """
    from .looking import tags_in

    wanted = set(tags_in(query))
    q = vectors([query])[0]
    scored = []
    for name, item in index.items():
        shared = len(wanted & set(item["tags"]))
        scored.append(
            (shared, cosine(q, item["vector"]), name)
        )
    scored.sort(reverse=True)
    return [
        (name, round(score, 3))
        for _, score, name in scored[:top]
    ]


def save(index, path):
    Path(path).write_text(json.dumps(index))


def load(path):
    return json.loads(Path(path).read_text())
