# Log each sub-agent call’s task and result to see what’s looping:
print(f"Delegating to {name}: {args['task']}")
# Often caused by a sub-agent returning an unhelpful or unclear
# result the orchestrator can’t act on.
