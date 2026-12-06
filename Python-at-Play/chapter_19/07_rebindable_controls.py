import pygame

pygame.init()
controls = {"left": "a", "right": "d", "jump": "space"}
codes = {action: pygame.key.key_code(name)
         for action, name in controls.items()}
print(codes["jump"] == pygame.K_SPACE)

# when the player presses a new key for "jump":
controls["jump"] = pygame.key.name(pygame.K_UP)
print(controls)
pygame.quit()
