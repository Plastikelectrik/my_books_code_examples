paused = False
# inside the event loop:
if event.type == pygame.KEYDOWN and event.key == pygame.K_p:
    paused = not paused
# in the update step:
if not paused:
    update_world()
