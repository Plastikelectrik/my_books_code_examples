import pygame

from camera import Camera

cam = Camera((960, 540), pygame.Rect(0, 0, 1920, 544))
cam.snap_to((100, 400))
print(cam.offset)
for _ in range(60):                   # one second at 60 FPS
    cam.update(1 / 60, (1200, 400), facing=1)
print(cam.offset)
