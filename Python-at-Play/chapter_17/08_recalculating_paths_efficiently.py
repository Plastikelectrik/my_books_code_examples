class Hunter:
    REPATH_TIME = 0.5

    def __init__(self):
        self.path, self.timer, self.player_cell = [], 0.0, None

    def update(self, dt, grid, my_cell, player_cell):
        self.timer -= dt
        moved = player_cell != self.player_cell
        if moved and self.timer <= 0:
            self.path = find_path(grid, my_cell, player_cell)
            self.player_cell = player_cell
            self.timer = self.REPATH_TIME
