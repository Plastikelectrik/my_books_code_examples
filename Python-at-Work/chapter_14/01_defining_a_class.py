class Employee:
    """An employee on the Brightline payroll."""

    def __init__(self, name, role, salary):
        self.name = name
        self.role = role
        self.salary = salary

    def describe(self):
        return f"{self.name} ({self.role}), ${self.salary:,}"

ana = Employee("Ana", "Analyst", 52000)
ben = Employee("Ben", "Developer", 61000)
print(ana.describe())
print(ben.name, ben.salary)
