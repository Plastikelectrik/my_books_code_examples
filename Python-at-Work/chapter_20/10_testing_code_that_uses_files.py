import csv

def count_late(path):
    with open(path, newline="", encoding="utf-8") as f:
        return sum(int(r["late"]) for r in csv.DictReader(f))

def test_count_late(tmp_path):
    file = tmp_path / "depot.csv"
    file.write_text("parcel,late\nP1,0\nP2,1\nP3,1\n",
                    encoding="utf-8")
    assert count_late(file) == 2
