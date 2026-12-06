def is_stomp(player_rect, player_vy, enemy_rect):
    falling = player_vy > 0
    feet_above = player_rect.bottom - enemy_rect.top < 12
    return falling and feet_above
