class Employee:
    def __init__(self, name, role, salary):
        self.name = name
        self.role = role
        self.salary = salary

    def __str__(self):
        return f"{self.name}, {self.role}"

    def __repr__(self):
        return (f"Employee({self.name!r}, {self.role!r}, "
                f"{self.salary!r})")

cleo = Employee("Cleo", "Manager", 74000)
print(cleo)
print(repr(cleo))
print([cleo])
