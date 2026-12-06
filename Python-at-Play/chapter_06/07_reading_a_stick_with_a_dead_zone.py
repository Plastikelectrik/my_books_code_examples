DEAD_ZONE = 0.2


def stick_value(pad, axis):
    value = pad.get_axis(axis)
    return 0.0 if abs(value) < DEAD_ZONE else value
