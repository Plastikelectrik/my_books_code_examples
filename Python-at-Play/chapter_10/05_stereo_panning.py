def pan_for(x, width):
    right = max(0.0, min(1.0, x / width))
    return 1.0 - right, right


channel = explosion.play()
if channel is not None:
    channel.set_volume(*pan_for(asteroid.rect.centerx, WIDTH))
