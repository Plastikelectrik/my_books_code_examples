answer = ""
while answer not in ("yes", "no"):
    answer = input("Send the report now? (yes/no) ")
    answer = answer.strip().lower()
print(f"You chose: {answer}")
