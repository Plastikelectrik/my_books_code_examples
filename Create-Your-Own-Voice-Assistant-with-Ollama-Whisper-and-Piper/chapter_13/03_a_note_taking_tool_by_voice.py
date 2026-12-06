import os

def save_voice_note(content):
    os.makedirs("voice_notes", exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    with open(f"voice_notes/{timestamp}.txt", "w") as f:
        f.write(content)
    return "Note saved."

note_tool = {
    "type": "function",
    "function": {"name": "save_voice_note", "description": "Save a spoken note for later",
        "parameters": {"type": "object", "properties": {"content": {"type": "string"}}, "required": ["content"]}},
}
