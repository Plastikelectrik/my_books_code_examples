python release.py
Releasing Lantern Run 1.1.0 for windows

=== 1. Tests ===
$ python -m pytest -q
21 passed in 0.95s

=== 2. Levels ===
level1.txt: OK
level2.txt: OK

=== 3. Build ===
$ python -m PyInstaller --noconfirm --name LanternRun ...

=== 4. Package ===
Created LanternRun-1.1.0-windows.zip
SHA-256 9f2c51e0...
