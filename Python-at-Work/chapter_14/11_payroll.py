# payroll.py
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")

class Employee:
    def __init__(self, name: str, role: str, salary):
        self.name = name
        self.role = role
        self.salary = Decimal(str(salary))

    def give_raise(self, percent) -> None:
        factor = 1 + Decimal(str(percent)) / 100
        self.salary = (self.salary * factor).quantize(
            CENT, ROUND_HALF_UP)

    def monthly_cost(self) -> Decimal:
        return (self.salary / 12).quantize(CENT, ROUND_HALF_UP)

    def __repr__(self) -> str:
        return f"Employee({self.name!r}, {self.role!r})"

class Manager(Employee):
    def __init__(self, name, role, salary, bonus):
        super().__init__(name, role, salary)
        self.bonus = Decimal(str(bonus))

    def monthly_cost(self) -> Decimal:
        total = (self.salary + self.bonus) / 12
        return total.quantize(CENT, ROUND_HALF_UP)

team = [
    Employee("Ana", "Analyst", 52000),
    Employee("Ben", "Developer", 61000),
    Manager("Cleo", "Manager", 74000, bonus=8000),
]

for person in team:
    if person.role == "Analyst":
        person.give_raise(3.5)

print(f"{'Name':<6}{'Role':<11}{'Monthly':>10}")
for person in team:
    print(f"{person.name:<6}{person.role:<11}"
          f"{person.monthly_cost():>10,}")
total = sum(p.monthly_cost() for p in team)
print(f"{'Total':<17}{total:>10,}")
