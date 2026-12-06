pygame.mixer.pre_init(44100, -16, 2, 512)    # before init
pygame.init()
audio = SoundManager(["coin", "hit", "explosion"])

# in the event loop:
elif event.type == pygame.KEYDOWN and event.key == pygame.K_m:
    audio.toggle_mute()

# after updating the sprites:
for crate in pygame.sprite.spritecollide(ship, crates, True):
    score += 10
    audio.play("coin", crate.rect.centerx)
for rock in pygame.sprite.spritecollide(
        ship, asteroids, True, pygame.sprite.collide_mask):
    lives -= 1
    audio.play("hit")
    audio.play("explosion", rock.rect.centerx)
