if player.just_jumped:
    sounds.play("jump")
    particles.burst(player.rect.midbottom, DUST, count=6)
