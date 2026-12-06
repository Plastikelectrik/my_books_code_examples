for event in pygame.event.get():
    if event.type == pygame.MOUSEBUTTONDOWN and event.button == 1:
        print("Left click at", event.pos)

x, y = pygame.mouse.get_pos()
left_held, middle_held, right_held = pygame.mouse.get_pressed()
