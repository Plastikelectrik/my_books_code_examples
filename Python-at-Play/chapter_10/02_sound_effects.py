import pygame

pygame.init()
coin = pygame.mixer.Sound("assets/sounds/coin.wav")
print(round(coin.get_length(), 2), "seconds")
coin.set_volume(0.6)
channel = coin.play()
print(channel is not None)
pygame.quit()
