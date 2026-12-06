items = 1_000
box_size = 24

full_boxes = items // box_size
leftover = items % box_size
print(f"{full_boxes} full boxes, {leftover} loose items")

minutes = 135
print(f"{minutes // 60} h {minutes % 60} min")
