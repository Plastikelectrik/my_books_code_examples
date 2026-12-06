if detect_repetition(messages):
    messages.append({
        "role": "user",
        "content": "You've called the same tool with the same arguments multiple times without progress. Try a different approach or explain why you're stuck.",
    })
