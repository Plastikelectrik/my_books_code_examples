from openpyxl import load_workbook

wb = load_workbook("summary.xlsx")
ws = wb["Summary"]
for city, orders, revenue in ws.iter_rows(min_row=2, max_row=3,
                                          values_only=True):
    print(city, orders, revenue)
