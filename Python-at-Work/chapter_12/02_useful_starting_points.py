from pathlib import Path

print(Path.cwd())        # the current working directory
print(Path.home())       # your home folder
here = Path(__file__).parent   # folder of this script
