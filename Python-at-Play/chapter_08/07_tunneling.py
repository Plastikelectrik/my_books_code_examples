steps = max(1, int(velocity.length() * dt // 8) + 1)
for _ in range(steps):
    pos += velocity * (dt / steps)
    check_collisions()
