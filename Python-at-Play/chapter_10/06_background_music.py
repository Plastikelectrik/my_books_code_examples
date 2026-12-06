import pygame

pygame.init()
pygame.mixer.music.load("assets/sounds/music.wav")
pygame.mixer.music.set_volume(0.4)
pygame.mixer.music.play(loops=-1, fade_ms=1000)
print(pygame.mixer.music.get_busy())
pygame.quit()
