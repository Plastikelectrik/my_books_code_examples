class GameOverScene(Scene):
    def __init__(self, game, score):
        super().__init__(game)
        self.score = score

# inside the play scene, when lives run out:
self.game.change(GameOverScene(self.game, self.score))
