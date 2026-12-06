import os

def list_voice_notes():
    os.makedirs("voice_notes", exist_ok=True)
    files = sorted(os.listdir("voice_notes"), reverse=True)[:5]
    if not files:
        return "You don't have any saved notes yet."
    notes = []
    for f in files:
        with open(f"voice_notes/{f}") as file:
            notes.append(file.read().strip())
    return "Here are your recent notes: " + "; ".join(notes)

list_notes_tool = {
    "type": "function",
    "function": {"name": "list_voice_notes", "description": "List your 5 most recent saved notes",
        "parameters": {"type": "object", "properties": {}}},
}
