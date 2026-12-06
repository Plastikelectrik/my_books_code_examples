# guardrail_policy.py
GUARDRAIL_POLICY = {
    "step_limits": {"simple_task": 6, "research_task": 12, "orchestrated_task": 25},
    "repetition_window": 3,
    "requires_approval": {"write_file", "run_command", "forget_fact"},
    "shell_allowlist": {"ls", "cat", "grep", "wc", "head", "tail", "find"},
    "max_file_size_bytes": 10 * 1024 * 1024,
    "web_rate_limit": {"max_calls": 10, "period_seconds": 60},
}
