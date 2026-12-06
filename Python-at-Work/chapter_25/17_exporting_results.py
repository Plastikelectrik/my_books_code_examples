report.to_csv("region_report.csv", index=False)
with pd.ExcelWriter("q1_report.xlsx") as writer:
    summary.to_excel(writer, sheet_name="By channel")
    pivot.to_excel(writer, sheet_name="Region x month")
print("saved")
