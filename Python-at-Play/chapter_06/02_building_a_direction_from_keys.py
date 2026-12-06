direction = keys[pygame.K_DOWN] - keys[pygame.K_UP]
paddle_pos.y += direction * PADDLE_SPEED * dt
