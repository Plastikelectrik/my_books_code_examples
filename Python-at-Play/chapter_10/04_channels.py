pygame.mixer.set_reserved(1)
player_channel = pygame.mixer.Channel(0)
player_channel.play(jump_sound)
