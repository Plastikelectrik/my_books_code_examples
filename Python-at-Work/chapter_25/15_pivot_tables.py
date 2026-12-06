pivot = orders.pivot_table(index="region", columns="month",
                           values="amount", aggfunc="sum",
                           fill_value=0)
print(pivot)
