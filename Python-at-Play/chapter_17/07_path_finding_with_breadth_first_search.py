from collections import deque


def find_path(grid, start, goal):
    came_from = {start: None}
    queue = deque([start])
    while queue:
        current = queue.popleft()
        if current == goal:
            break
        col, row = current
        for step in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nxt = (col + step[0], row + step[1])
            inside = 0 <= nxt[1] < len(grid) and \
                0 <= nxt[0] < len(grid[0])
            if inside and grid[nxt[1]][nxt[0]] != "#" \
                    and nxt not in came_from:
                came_from[nxt] = current
                queue.append(nxt)
    if goal not in came_from:
        return []
    path = [goal]
    while path[-1] != start:
        path.append(came_from[path[-1]])
    return path[::-1]


grid = ["....#...",
        "..#.#.#.",
        "..#...#.",
        "..####..",
        "........"]
path = find_path(grid, (0, 0), (7, 0))
print(len(path) - 1, "steps")
print(path[:4])
