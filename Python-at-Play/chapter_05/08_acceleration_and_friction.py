speed_up = 1.05          # 5% faster on each paddle hit
vel *= speed_up

FRICTION = 4.0           # how quickly the player slows down
vel -= vel * min(1, FRICTION * dt)
