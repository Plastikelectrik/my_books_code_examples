from decimal import Decimal, ROUND_HALF_UP

class Employee:
    def __init__(self, name, role, salary):
        self.name = name
        self.role = role
        self.salary = Decimal(str(salary))

    def give_raise(self, percent):
        """Increase salary by a percentage, rounded to the cent."""
        factor = 1 + Decimal(str(percent)) / 100
        new = self.salary * factor
        self.salary = new.quantize(Decimal("0.01"),
                                   ROUND_HALF_UP)

ana = Employee("Ana", "Analyst", 52000)
ana.give_raise(3.5)
print(ana.salary)
