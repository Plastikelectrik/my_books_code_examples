import pygame
from PIL import Image

pygame.init()
screen = pygame.display.set_mode((320, 180))
frames = []
for i in range(30):
    screen.fill((24, 22, 48))
    pygame.draw.circle(screen, (250, 200, 70), (20 + i * 10, 90), 12)
    raw = pygame.image.tobytes(screen, "RGB")
    frames.append(Image.frombytes("RGB", screen.get_size(), raw))
pygame.quit()

frames[0].save("demo.gif", save_all=True, append_images=frames[1:],
               duration=33, loop=0)
saved = Image.open("demo.gif").n_frames
print(len(frames), "frames,", saved, "in GIF")
