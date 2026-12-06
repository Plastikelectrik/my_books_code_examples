def run_orchestrator_instrumented(goal, max_steps=10):
    total_calls = {"orchestrator": 0, "subagents": 0}
    # ...wrap each model call in the orchestrator loop and each
    # sub-agent loop with a counter increment, then report both
    # totals at the end for a direct before/after comparison
    return total_calls
