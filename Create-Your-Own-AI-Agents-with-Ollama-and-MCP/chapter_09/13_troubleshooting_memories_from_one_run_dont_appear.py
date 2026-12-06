# Confirm build_system_prompt() is actually being called for
# every new run_agent() invocation, not just the first one in a
# session:
print(build_system_prompt())  # inspect what’s actually injected
