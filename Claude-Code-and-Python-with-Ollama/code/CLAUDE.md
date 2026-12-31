# Ten private programs with local models

Each folder is one project. They share the folder kit.

## Orders
- Tests: uv run pytest
- One project: uv run pytest tests/test_inbox_sorter.py
- Exam with a real model (minutes): uv run python -m NAME.exam

## Rules
- Read the SPEC.md of a project before you change it.
- Only kit/model.py speaks with Ollama.
- The model points. Python checks and copies.
- Tests use the class Prepared, never a real model.
- All the samples are invented. Never ask for real ones.

## Before you say that you have finished
- Run the tests, and show the last line.
- Say what you have assumed, and what you have not checked.
