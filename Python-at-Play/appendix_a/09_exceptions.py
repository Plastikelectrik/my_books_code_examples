def read_number(text):
    try:
        return int(text)
    except ValueError:
        return 0


print(read_number("42"), read_number("forty-two"))
