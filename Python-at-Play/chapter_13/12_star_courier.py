# star_courier.py - version 1.0: changes to PlayScene
from courier_fx import Coin, Explosion, slice_row

# in Game.__init__, slice the sheets once:
self.coin_frames = slice_row(load("coin_sheet.png"), 16, 16)
self.boom_frames = slice_row(load("explosion_sheet.png"), 48, 48)

# in PlayScene.__init__:
self.coins = pygame.sprite.Group()
self.coin_timer = 5.0
self.invulnerable = 0.0

# in PlayScene.update, after the rock timer:
self.coin_timer -= dt
if self.coin_timer <= 0:
    self.coin_timer = random.uniform(4, 8)
    x = random.randint(40, WIDTH - 40)
    Coin(self.game.coin_frames, (x, -20), self.all, self.coins)
for coin in pygame.sprite.spritecollide(self.ship, self.coins,
                                        True):
    self.score += coin.value
    self.game.audio.play("coin")

# replace the asteroid check:
self.invulnerable = max(0.0, self.invulnerable - dt)
if self.invulnerable == 0:
    for rock in pygame.sprite.spritecollide(
            self.ship, self.rocks, True,
            pygame.sprite.collide_mask):
        Explosion(self.game.boom_frames, rock.rect.center,
                  self.all)
        self.lives -= 1
        self.invulnerable = 2.0
        self.game.audio.play("explosion")
blink = int(self.invulnerable * 10) % 2 == 1
self.ship.image.set_alpha(60 if blink else 255)
