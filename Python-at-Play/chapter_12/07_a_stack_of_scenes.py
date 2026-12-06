class SceneStack:
    def __init__(self):
        self.stack = []

    def push(self, scene):
        self.stack.append(scene)

    def pop(self):
        return self.stack.pop()

    @property
    def top(self):
        return self.stack[-1]


s = SceneStack()
for name in ("title", "settings", "confirm"):
    s.push(name)
s.pop()
print(s.top, len(s.stack))
