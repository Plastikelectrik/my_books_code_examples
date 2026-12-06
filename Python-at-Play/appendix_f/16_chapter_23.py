def test_no_double_jump(make_level, keys):
    level = make_level(FLAT)
    player = Player(level.spawns["P"][0])
    simulate(player, level, keys(), 30)
    player.press_jump()
    simulate(player, level, keys(pygame.K_SPACE), 15)
    rising = player.vel.y
    player.press_jump()
    simulate(player, level, keys(pygame.K_SPACE), 1)
    assert player.vel.y > rising        # gravity, not a new jump
