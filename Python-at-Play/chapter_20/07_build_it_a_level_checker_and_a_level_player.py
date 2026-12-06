from check_level import check_level

broken = """\
..P.....S....
000...0.....0
111...1.....1
"""
for problem in check_level(broken):
    print(problem)
