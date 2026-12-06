from pathlib import Path

TILE, VIEW_W, VIEW_H = 32, 960, 540
rows = Path("assets/levels/level1.txt").read_text().splitlines()
tiles = {(c, r) for r, row in enumerate(rows)
         for c, ch in enumerate(row) if ch in "012345"}
visible = [(c, r) for c, r in tiles
           if c <= VIEW_W // TILE and r <= VIEW_H // TILE]
print(len(tiles), "tiles in the level,", len(visible), "drawn")
