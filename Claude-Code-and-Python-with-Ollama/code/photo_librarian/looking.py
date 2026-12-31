"""The model describes. Python keeps only the words of the list."""

import io
import re

from PIL import Image, ImageOps

from kit.model import Trouble

from .vocabulary import WORDS

SIZE = 512

RULES = """You describe photographs. Answer with one short sentence
that names the main things you see. Never name a person: say a
woman, a man, or a child."""


def prepare(path):
    """A small, straight picture."""
    try:
        image = ImageOps.exif_transpose(
            Image.open(path)
        ).convert("RGB")
    except OSError as error:
        raise Trouble("It is not a picture.") from error
    image.thumbnail((SIZE, SIZE))
    out = io.BytesIO()
    image.save(out, "JPEG", quality=90)
    return out.getvalue()


def tags_in(sentence):
    """The tags whose words are in the sentence, in list order."""
    words = set(re.findall(r"[a-z]+", sentence.lower()))
    return [
        tag for tag, forms in WORDS.items() if forms & words
    ]


def look(path, model):
    """The tags of a photograph. The sentence itself is not kept."""
    sentence = model.write(
        RULES,
        "Describe this photograph.",
        images=[prepare(path)],
        longest=90,
    )
    tags = tags_in(sentence)
    if not tags:
        raise Trouble(
            "No word of the list is in the description."
        )
    return tags
