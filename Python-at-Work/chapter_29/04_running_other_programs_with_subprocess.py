import subprocess
import sys

result = subprocess.run(
    [sys.executable, "--version"],
    capture_output=True, text=True, check=True, timeout=30,
)
print(result.stdout.startswith("Python 3"))
