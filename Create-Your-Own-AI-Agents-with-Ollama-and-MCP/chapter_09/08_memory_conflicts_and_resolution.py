def remember_with_conflict_check(new_fact):
    existing = recall_all(limit=20)
    check_prompt = (
        f"New fact to remember: {new_fact}\n"
        f"Existing memories: {existing}\n"
        f"Does the new fact contradict any existing memory? If so, name which one. Otherwise say 'no conflict'."
    )
    # ...call the model with check_prompt, and if a conflict is found,
    # forget() the outdated one before remember()-ing the new fact
