class Employee:
    def __init__(self, name, salary):
        self.name, self.salary = name, salary

    @classmethod
    def from_row(cls, row):
        return cls(row["name"].strip(), int(row["salary"]))

e = Employee.from_row({"name": " Ana ", "salary": "52000"})
print(e.name, e.salary)
