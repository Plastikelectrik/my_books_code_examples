from openpyxl import Workbook, load_workbook

tpl = Workbook()                       # stand-in template
tpl.active["A1"] = "Weekly report"
tpl.save("template.xlsx")

wb = load_workbook("template.xlsx")
ws = wb.active
ws["B3"] = "2026-W10"
ws["B4"] = 80087.50
wb.save("2026-W10_report.xlsx")
print(load_workbook("2026-W10_report.xlsx").active["B3"].value)
