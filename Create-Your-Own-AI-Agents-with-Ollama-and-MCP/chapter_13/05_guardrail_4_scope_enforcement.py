def check_scope(goal, recent_action):
    check_prompt = (
        f"Original goal: {goal}\n"
        f"Recent action taken: {recent_action}\n"
        f"Was this action necessary to accomplish the goal? Answer only yes or no."
    )
    response = requests.post(
        f"{OLLAMA_URL}/api/generate",
        json={"model": MODEL, "prompt": check_prompt, "stream": False},
    ).json()
    return "yes" in response["response"].strip().lower()
