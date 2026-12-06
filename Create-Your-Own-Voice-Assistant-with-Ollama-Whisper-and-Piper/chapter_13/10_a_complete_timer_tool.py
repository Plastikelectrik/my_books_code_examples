import threading

active_timers = {}

def set_timer(seconds, label="Timer"):
    def notify():
        alert_on_failure(f"{label} finished!")  # reuses Ch.15's webhook helper
    timer = threading.Timer(seconds, notify)
    timer.start()
    active_timers[label] = timer
    return f"Okay, {label} set for {seconds} seconds."

timer_tool = {
    "type": "function",
    "function": {"name": "set_timer", "description": "Set a countdown timer",
        "parameters": {"type": "object",
            "properties": {"seconds": {"type": "integer"}, "label": {"type": "string"}},
            "required": ["seconds"]}},
}
