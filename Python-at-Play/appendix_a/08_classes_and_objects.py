class Counter:
    def __init__(self, start=0):
        self.value = start

    def add(self, amount=1):
        self.value += amount
        return self.value


class LimitedCounter(Counter):
    def __init__(self, limit):
        super().__init__()
        self.limit = limit

    def add(self, amount=1):
        return min(super().add(amount), self.limit)


c = LimitedCounter(2)
print([c.add() for _ in range(3)])
