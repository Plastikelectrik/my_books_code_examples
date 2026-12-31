"""python -m recipe_scaler.exam: eight ingredients, a real model, from 4 to 6 people.

The truth is written by us from the recipe, before the run.
"""

from pathlib import Path

from kit.exam import Exam
from kit.model import Local

from .scaler import find_line, scaled

# ingredient, the line that gives its amount, and the amount for 6 people
TRUTH = [
    ("Flour", "Flour: 250 g", "375 g"),
    ("Eggs", "Eggs: 2", "3"),
    ("Milk", "Milk: 500 ml", "750 ml"),
    ("Sugar", "Sugar: 100 g", "150 g"),
    ("Butter", "Butter: 60 g", "90 g"),
    ("Salt", "Salt: 1 tsp", "1.5 tsp"),
    ("Lemon", "Lemon: 1", "1.5"),
    ("Oil", "Oil: 2 tbsp", "3 tbsp"),
]

if __name__ == "__main__":
    exam, model = Exam("recipe scaler"), Local()
    recipe = (Path(__file__).parent / "samples" / "recipe.txt").read_text(
        encoding="utf-8"
    )
    for ingredient, truth_line, truth_amount in TRUTH:
        line, reason = find_line(ingredient, recipe, model)
        if "Ollama" in reason:
            raise SystemExit("Stopped: Ollama is not running.")
        if reason:
            print(f"  doubt: {ingredient}: {reason}")
        amount = scaled(line, 4, 6) if line else None
        exam.check("ingredient line", ingredient, line, truth_line)
        exam.check("scaled amount", ingredient, amount, truth_amount)
    ok = exam.report(**{"ingredient line": 7, "scaled amount": 7})
    raise SystemExit(0 if ok else 1)
