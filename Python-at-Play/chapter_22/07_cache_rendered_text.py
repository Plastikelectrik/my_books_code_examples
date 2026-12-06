import pygame

pygame.init()
font = pygame.font.Font(None, 36)
cache = {}


def render_cached(text, color):
    key = (text, color)
    if key not in cache:
        cache[key] = font.render(text, True, color)
    return cache[key]


for _ in range(100):
    render_cached("LANTERNS 3/7", (250, 200, 70))
print(len(cache), "rendering(s) for 100 frames")
pygame.quit()
