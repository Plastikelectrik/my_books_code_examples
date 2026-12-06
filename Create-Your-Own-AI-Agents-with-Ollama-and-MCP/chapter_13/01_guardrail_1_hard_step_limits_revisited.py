# A tiered approach rather than one global constant:
STEP_LIMITS = {
    "simple_task": 6,
    "research_task": 12,
    "orchestrated_task": 25,  # accounts for nested sub-agent loops
}
