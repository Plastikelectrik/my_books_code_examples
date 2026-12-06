def vertical_input(keys, pad, up_key, down_key):
    value = keys[down_key] - keys[up_key]
    if pad is not None:
        stick = pad.get_axis(1)
        if abs(stick) > 0.2:
            value = stick
    return max(-1.0, min(1.0, value))
