from collections import Counter

text = "the van left the depot and the van returned"
print(Counter(text.split()).most_common(2))
