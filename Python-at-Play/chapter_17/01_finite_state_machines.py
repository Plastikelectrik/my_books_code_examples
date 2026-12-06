def next_state(state, sees_player, lost_time, at_home):
    if state == "patrol" and sees_player:
        return "chase"
    if state == "chase" and lost_time > 2.0:
        return "return"
    if state == "return":
        if sees_player:
            return "chase"
        if at_home:
            return "patrol"
    return state


print(next_state("patrol", True, 0.0, False))
print(next_state("chase", False, 2.5, False))
print(next_state("return", False, 0.0, True))
print(next_state("patrol", False, 0.0, True))
