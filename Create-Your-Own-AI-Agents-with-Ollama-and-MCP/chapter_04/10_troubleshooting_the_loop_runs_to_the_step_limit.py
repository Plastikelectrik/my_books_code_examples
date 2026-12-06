# Print each message as it’s appended to see where reasoning
# breaks down:
print(json.dumps(message, indent=2))
# Common cause: the tool result isn’t informative enough for the
# model to recognize the goal is met.
