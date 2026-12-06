class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary          # goes through the setter

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, value):
        if value < 0:
            raise ValueError("salary cannot be negative")
        self._salary = value

    @property
    def monthly(self):
        return round(self._salary / 12, 2)

dev = Employee("Dev", 61000)
print(dev.monthly)
try:
    dev.salary = -5
except ValueError as err:
    print("Rejected:", err)
