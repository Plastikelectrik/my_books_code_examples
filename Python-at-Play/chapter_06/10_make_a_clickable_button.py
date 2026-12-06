import pygame

button = pygame.Rect(300, 260, 200, 60)


def handle_click(event):
    if (event.type == pygame.MOUSEBUTTONDOWN
            and event.button == 1
            and button.collidepoint(event.pos)):
        return "start"
    return None


fake = pygame.event.Event(pygame.MOUSEBUTTONDOWN,
                          button=1, pos=(400, 290))
print(handle_click(fake))
