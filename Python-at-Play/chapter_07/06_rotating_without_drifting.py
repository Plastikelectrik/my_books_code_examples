rotated = pygame.transform.rotate(original, angle)
rect = rotated.get_rect(center=old_center)
screen.blit(rotated, rect)
