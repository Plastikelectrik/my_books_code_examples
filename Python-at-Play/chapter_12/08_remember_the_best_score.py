class Game:
    best = 0

    def record(self, score):
        self.best = max(self.best, score)
        return score == self.best and score > 0


game = Game()
print(game.record(120), game.record(80), game.best)
