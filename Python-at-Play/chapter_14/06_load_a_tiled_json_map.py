import json

tiled = json.loads("""{"width": 4, "height": 2, "layers": [
  {"type": "tilelayer", "data": [0, 0, 3, 0, 1, 1, 1, 1]}]}""")
layer = tiled["layers"][0]
w = tiled["width"]
data = layer["data"]
grid = [data[i:i + w] for i in range(0, len(data), w)]
print(grid)
