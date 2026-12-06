# Confirm the command is actually in ALLOWED_COMMANDS, and check
# both stdout and stderr — some commands write errors to stderr
# even on a technically successful exit:
print(result.stdout, result.stderr, result.returncode)
