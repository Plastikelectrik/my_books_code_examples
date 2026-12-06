SPAWN_CRATE = pygame.event.custom_type()
pygame.time.set_timer(SPAWN_CRATE, 1200)     # every 1.2 seconds

for event in pygame.event.get():
    if event.type == SPAWN_CRATE:
        Crate(crate_image, random_position(), all_sprites, crates)
