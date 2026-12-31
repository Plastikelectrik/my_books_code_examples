"""python -m shelf_labeler.exam: twelve products, a real model.

The truth is written by us from the product names, before the run.
A label is right when it equals the truth. A doubt is never right.
"""

from kit.exam import Exam
from kit.model import Local

from .labeler import CATEGORIES, label

TRUTH = {
    "Whole milk 1 L": "dairy",
    "Sourdough loaf 500 g": "bakery",
    "Red apples 1 kg": "fruit",
    "Orange juice 1 L": "drinks",
    "Stapler, metal": "other",
    "Sparkling water 2 L": "drinks",
    "Greek yogurt 500 g": "dairy",
    "Croissant x4": "bakery",
    "Bananas 1 kg": "fruit",
    "Cola 330 ml": "drinks",
    "Batteries AA x4": "other",
    "Blueberry muffin": "bakery",
}

if __name__ == "__main__":
    exam, model = Exam("shelf labeler"), Local()
    for line, truth in TRUTH.items():
        category, reason = label(line, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {line}: {reason}")
        exam.check("in the list", line, category in CATEGORIES, True)
        exam.check("right category", line, category, truth)
    ok = exam.report(**{"in the list": 12, "right category": 10})
    raise SystemExit(0 if ok else 1)
