def sees(self, player):
    dx = abs(player.rect.centerx - self.rect.centerx)
    above = self.rect.bottom - player.rect.bottom
    return dx < SIGHT and -16 < above < 24
