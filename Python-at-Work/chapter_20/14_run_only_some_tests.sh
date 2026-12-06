python -m pytest tests/test_pricing.py
python -m pytest -k "discount and not priority"
python -m pytest -x --lf
