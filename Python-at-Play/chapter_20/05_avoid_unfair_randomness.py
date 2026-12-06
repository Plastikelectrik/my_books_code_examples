import random


class Bag:
    def __init__(self, items):
        self.items, self.bag = list(items), []

    def draw(self):
        if not self.bag:
            self.bag = self.items[:]
            random.shuffle(self.bag)
        return self.bag.pop()


random.seed(3)
bag = Bag(["rock"] * 3 + ["crate"] * 2)
print(" ".join(bag.draw() for _ in range(10)))
