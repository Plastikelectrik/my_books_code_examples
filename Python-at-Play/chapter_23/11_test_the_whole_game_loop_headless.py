def test_game_runs_for_five_seconds():
    from effects import Sounds
    from lantern_run import Game, make_backdrop
    screen = pygame.display.set_mode((960, 540))
    game = Game(Sounds([]))
    font = pygame.font.Font(None, 36)
    for _ in range(300):
        game.update(1 / 60, Keys(pygame.K_RIGHT))
        game.draw(screen, make_backdrop(), screen, font, font)
    assert game.state in ("playing", "over")
