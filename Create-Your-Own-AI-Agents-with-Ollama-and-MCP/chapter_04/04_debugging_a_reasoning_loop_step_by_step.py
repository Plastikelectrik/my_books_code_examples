for step in range(max_steps):
    response = requests.post(...).json()
    message = response["message"]
    messages.append(message)
    print(f"--- Step {step} ---")
    print(json.dumps(message, indent=2)[:500])
    # ...rest of loop unchanged
