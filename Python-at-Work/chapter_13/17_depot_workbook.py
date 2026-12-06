# depot_workbook.py
import csv
from collections import defaultdict
from openpyxl import Workbook
from openpyxl.styles import Font

def summarize(path):
    stats = defaultdict(lambda: {"parcels": 0, "late": 0})
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            depot = row["depot"].title()
            stats[depot]["parcels"] += 1
            stats[depot]["late"] += int(row["late"])
    return dict(sorted(stats.items()))

def write_workbook(stats, path):
    wb = Workbook()
    ws = wb.active
    ws.title = "Delays"
    ws.append(["Depot", "Parcels", "Late", "Late %"])
    for depot, s in stats.items():
        r = ws.max_row + 1
        ws.append([depot, s["parcels"], s["late"],
                   f"=C{r}/B{r}"])
        ws[f"D{r}"].number_format = "0.0%"
    last = ws.max_row
    ws.append(["Total", f"=SUM(B2:B{last})",
               f"=SUM(C2:C{last})", f"=C{last + 1}/B{last + 1}"])
    ws[f"D{last + 1}"].number_format = "0.0%"
    for cell in ws[1] + ws[last + 1]:
        cell.font = Font(bold=True)
    wb.save(path)

if __name__ == "__main__":
    stats = summarize("all_depots.csv")
    for depot, s in stats.items():
        print(depot, s)
    write_workbook(stats, "delays.xlsx")
