import pygame


class TextCache:
    def __init__(self, font):
        self.font = font
        self.cache = {}

    def get(self, text, color):
        key = (text, tuple(color))
        if key not in self.cache:
            if len(self.cache) > 200:
                self.cache.clear()
            self.cache[key] = self.font.render(text, True, color)
        return self.cache[key]


pygame.init()
texts = TextCache(pygame.font.Font(None, 30))
a = texts.get("Score: 120", (255, 255, 255))
b = texts.get("Score: 120", (255, 255, 255))
print(a is b, len(texts.cache))
pygame.quit()
