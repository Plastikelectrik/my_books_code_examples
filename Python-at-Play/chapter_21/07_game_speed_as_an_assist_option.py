GAME_SPEEDS = [1.0, 0.85, 0.7]


def scaled_dt(raw_dt, speed_index):
    return raw_dt * GAME_SPEEDS[speed_index]


print([round(scaled_dt(1 / 60, i), 4) for i in range(3)])
