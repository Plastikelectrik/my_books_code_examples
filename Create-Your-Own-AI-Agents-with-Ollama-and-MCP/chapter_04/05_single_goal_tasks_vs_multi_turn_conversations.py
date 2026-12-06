def is_continuation(new_message, current_goal):
    # A simple heuristic: short, referential messages are usually continuations
    referential_words = {"it", "that", "instead", "also", "actually"}
    return any(w in new_message.lower().split() for w in referential_words)
