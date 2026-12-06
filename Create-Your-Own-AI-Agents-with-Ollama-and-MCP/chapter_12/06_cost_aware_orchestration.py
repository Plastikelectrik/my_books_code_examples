MAX_DELEGATIONS_PER_JOB = 8

def check_delegation_budget(delegation_count):
    if delegation_count >= MAX_DELEGATIONS_PER_JOB:
        return "Error: delegation budget exceeded for this job — synthesize with what you have."
    return None
