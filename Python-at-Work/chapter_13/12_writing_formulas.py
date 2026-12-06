ws["A4"] = "Total"
ws["B4"] = "=SUM(B2:B3)"
ws["C4"] = "=SUM(C2:C3)"
wb.save("summary.xlsx")
