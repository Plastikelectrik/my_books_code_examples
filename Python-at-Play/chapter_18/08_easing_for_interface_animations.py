def ease_out_back(t, overshoot=1.7):
    t -= 1
    return 1 + (overshoot + 1) * t ** 3 + overshoot * t ** 2


for t in (0.25, 0.5, 0.75, 1):
    print(t, round(ease_out_back(t), 2))
