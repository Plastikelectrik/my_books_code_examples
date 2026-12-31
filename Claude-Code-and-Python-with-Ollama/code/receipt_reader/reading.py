"""From a photograph to the lines of a ticket."""

import io
from typing import Literal

from PIL import Image, ImageOps
from pydantic import BaseModel, Field

from kit.lines import Lines
from kit.model import Trouble

SMALLEST, LARGEST = 300, 1100

COPY = """You copy the text of a ticket, line by line, from top to
bottom. Copy the numbers exactly. Do not add anything. Write
[?] where you cannot read. If the picture is too blurred to read,
return an empty list."""


class Copy(BaseModel):
    lines: list[str] = Field(
        max_length=30,
        description="the lines of the ticket, in order",
    )


class Places(BaseModel):
    shop: int = Field(
        description="line with the name of the "
        "shop or company"
    )
    date: int = Field(
        description="line with the date, or 0"
    )
    total: int = Field(
        description="line with the full price "
        "of everything, or 0"
    )
    category: Literal[
        "food", "transport", "hotel", "culture", "other"
    ]


POINT = """You receive the numbered lines of a ticket. Give the
number of the line for each thing. The shop is the name at the top
of the ticket, never a line that starts with From, To or an address.
The total is the full price of what was bought. It is not a
deposit, it is not the cash that the customer gave, and it is
not the change."""


def prepare(path):
    """Straight, gray, and with a reasonable size."""
    try:
        image = ImageOps.exif_transpose(Image.open(path))
        image = image.convert("L")
    except OSError as error:
        raise Trouble("It is not a picture.") from error
    if min(image.size) < SMALLEST:
        raise Trouble("The picture is too small.")
    image.thumbnail((LARGEST, LARGEST))
    out = io.BytesIO()
    image.save(out, "JPEG", quality=90)
    return out.getvalue()


def read_ticket(path, model):
    """Two questions: copy the text, and point to the lines."""
    copy = model.fill(
        Copy,
        COPY,
        "Copy this ticket.",
        images=[prepare(path)],
        longest=500,
    )
    kept = [x.strip() for x in copy.lines if x.strip()]
    if len(kept) < 3:
        raise Trouble("Almost nothing can be read.")
    if len(set(kept)) < len(kept) * 0.6:
        # a blurred picture: the model repeats lines it does
        # not see
        raise Trouble(
            "The model repeats itself: unreadable."
        )
    lines = Lines(kept)
    return lines, model.fill(Places, POINT, str(lines))
