from hypothesis import given, settings, strategies as st

def merge(slots):
    out = []
    for start, end in sorted(slots):
        if out and start <= out[-1][1]:
            out[-1] = (out[-1][0], end)     # the error
        else:
            out.append((start, end))
    return out

def is_busy(slots, hour):
    return any(a <= hour < b for a, b in slots)

slot = st.tuples(st.integers(0, 19), st.integers(1, 6)).map(
    lambda p: (p[0], p[0] + p[1]))

@settings(derandomize=True, database=None)
@given(st.lists(slot, max_size=5))
def joining_changes_no_hour(slots):
    joined = merge(slots)
    for hour in range(30):
        assert is_busy(joined, hour) == is_busy(slots, hour)

try:
    joining_changes_no_hour()
except AssertionError as e:
    print("It found one:")
    print([n for n in e.__notes__ if "slots" in n][0])
