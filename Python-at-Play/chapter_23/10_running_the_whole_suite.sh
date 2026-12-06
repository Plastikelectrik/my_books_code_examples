python -m pytest -q test_player.py   # one file
python -m pytest -q -k coyote        # names that match
python -m pytest -q -x               # stop at first failure
python -m pytest -q --lf             # rerun last failures
