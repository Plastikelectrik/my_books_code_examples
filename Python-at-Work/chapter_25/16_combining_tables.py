managers = pd.DataFrame({
    "region": ["North", "South", "East"],
    "manager": ["Maya", "Sam", "Priya"],
})
report = by_region.reset_index().merge(managers, on="region")
print(report)
