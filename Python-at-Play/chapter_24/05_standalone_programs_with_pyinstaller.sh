python -m pip install pyinstaller
pyinstaller --name LanternRun --windowed --onefile \
    --add-data "assets:assets" main.py
