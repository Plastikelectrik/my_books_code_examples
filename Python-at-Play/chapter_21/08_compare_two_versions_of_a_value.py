import random

VARIANTS = {"A": {"jump_speed": 680}, "B": {"jump_speed": 720}}


def choose_variant(tester_number):
    return "AB"[tester_number % 2]


for tester in range(4):
    v = choose_variant(tester)
    print(tester, v, VARIANTS[v])
