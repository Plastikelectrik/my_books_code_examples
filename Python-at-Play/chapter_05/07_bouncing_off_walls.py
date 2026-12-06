import pygame

HEIGHT = 600
pos = pygame.Vector2(400, 590)
vel = pygame.Vector2(200, 300)
radius = 8

pos += vel * 0.05
if pos.y + radius > HEIGHT:
    pos.y = HEIGHT - radius      # push back inside
    vel.y = -abs(vel.y)          # now moving up
print(pos, vel)
