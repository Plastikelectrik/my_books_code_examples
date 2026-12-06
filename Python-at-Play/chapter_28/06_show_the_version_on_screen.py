VERSION = "jam-3"
small = pygame.font.Font(None, 20)
label = small.render(VERSION, True, (120, 110, 160))
corner = (WIDTH - 6, HEIGHT - 4)
screen.blit(label, label.get_rect(bottomright=corner))
