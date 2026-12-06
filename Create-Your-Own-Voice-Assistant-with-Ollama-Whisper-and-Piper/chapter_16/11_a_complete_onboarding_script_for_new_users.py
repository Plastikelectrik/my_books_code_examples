ONBOARDING_MESSAGE = (
    "Hi! I'm your private voice assistant, running entirely on your own server. "
    "You can ask me questions, have me set reminders, save notes, or just chat. "
    "Everything you say stays here — nothing goes to any outside company. "
    "What would you like to try first?"
)

@app.post("/api/conversations/new-with-intro")
def new_conversation_with_intro():
    cid = db.create_conversation()
    db.add_message(cid, "assistant", ONBOARDING_MESSAGE)
    audio_path = synthesize(ONBOARDING_MESSAGE, "intro.wav")
    return {"conversation_id": cid, "intro_audio": audio_path}
