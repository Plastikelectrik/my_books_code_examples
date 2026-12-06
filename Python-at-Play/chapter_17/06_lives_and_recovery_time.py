def visible_while_blinking(timer, rate=10):
    return timer <= 0 or int(timer * rate) % 2 == 0


print([visible_while_blinking(t / 20) for t in range(6)])
