import sys

in_venv = sys.prefix != sys.base_prefix
print("virtual environment" if in_venv else "system Python")
