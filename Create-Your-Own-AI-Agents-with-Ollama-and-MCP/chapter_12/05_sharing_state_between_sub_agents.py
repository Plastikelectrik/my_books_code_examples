def run_subagent_with_context(name, task, shared_context, system_prompt, tools, tool_defs):
    full_task = f"{task}\n\nRelevant context from prior work:\n{shared_context}" if shared_context else task
    return run_subagent(name, full_task, system_prompt, tools, tool_defs)
