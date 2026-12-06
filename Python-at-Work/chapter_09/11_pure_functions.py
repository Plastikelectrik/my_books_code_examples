# pure: easy to test and reuse
def discount_rate(total, is_priority):
    if total >= 1000:
        return 0.15
    if total >= 500 or is_priority:
        return 0.05
    return 0.0

# not pure: prints, so it is harder to reuse
def show_discount(total, is_priority):
    print(f"Rate: {discount_rate(total, is_priority):.0%}")
