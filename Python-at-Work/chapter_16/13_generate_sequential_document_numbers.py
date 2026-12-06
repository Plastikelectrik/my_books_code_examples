from itertools import count

def invoice_numbers(year, start=1):
    for n in count(start):
        yield f"INV-{year}-{n:04d}"

numbers = invoice_numbers(2026)
print(next(numbers), next(numbers))
