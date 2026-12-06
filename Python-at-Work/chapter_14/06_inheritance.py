class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def annual_cost(self):
        return self.salary

class Manager(Employee):
    def __init__(self, name, salary, bonus):
        super().__init__(name, salary)
        self.bonus = bonus

    def annual_cost(self):
        return self.salary + self.bonus

staff = [Employee("Ana", 52000), Manager("Cleo", 74000, 8000)]
for person in staff:
    print(person.name, person.annual_cost())
