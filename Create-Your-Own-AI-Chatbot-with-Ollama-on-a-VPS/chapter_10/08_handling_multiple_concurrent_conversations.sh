# Two genuinely independent conversations, interleaved:
curl http://127.0.0.1:8000/chat -d '{"message": "My project is called Aurora."}'
# {"reply": "...", "conversation_id": 1}
curl http://127.0.0.1:8000/chat -d '{"message": "My project is called Zephyr."}'
# {"reply": "...", "conversation_id": 2}
curl http://127.0.0.1:8000/chat -d '{"message": "What is my project called?", "conversation_id": 1}'
# Should answer "Aurora", not "Zephyr"
