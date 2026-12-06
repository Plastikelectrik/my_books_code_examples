import pygame


def draw_bar(surface, x, y, w, h, value, maximum):
    ratio = max(0, min(1, value / maximum))
    pygame.draw.rect(surface, (60, 50, 90), (x, y, w, h),
                     border_radius=4)
    color = "limegreen" if ratio > 0.3 else "tomato"
    pygame.draw.rect(surface, color, (x, y, int(w * ratio), h),
                     border_radius=4)


screen = pygame.Surface((200, 40))
draw_bar(screen, 10, 10, 180, 16, value=25, maximum=100)
print(screen.get_at((50, 18)), screen.get_at((150, 18)))
