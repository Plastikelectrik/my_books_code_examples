from openpyxl import Workbook
from openpyxl.styles import Font

wb = Workbook()
ws = wb.active
ws.title = "Summary"

ws.append(["City", "Orders", "Revenue"])
ws.append(["Leeds", 2, 363.35])
ws.append(["York", 1, 48.00])

for cell in ws[1]:
    cell.font = Font(bold=True)
ws.column_dimensions["A"].width = 14
for row in ws.iter_rows(min_row=2, min_col=3, max_col=3):
    row[0].number_format = "#,##0.00"

wb.save("summary.xlsx")
