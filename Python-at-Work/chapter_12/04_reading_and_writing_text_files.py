from pathlib import Path

note = Path("note.txt")
note.write_text("Truck 4 delayed\nTruck 7 on time\n",
                encoding="utf-8")
content = note.read_text(encoding="utf-8")
print(content.splitlines())
