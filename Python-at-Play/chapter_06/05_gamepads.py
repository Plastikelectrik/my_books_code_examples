import pygame

pygame.init()
count = pygame.joystick.get_count()
print("Controllers connected:", count)
pads = [pygame.joystick.Joystick(i) for i in range(count)]
for pad in pads:
    print(pad.get_name(), pad.get_numaxes(), "axes")
pygame.quit()
