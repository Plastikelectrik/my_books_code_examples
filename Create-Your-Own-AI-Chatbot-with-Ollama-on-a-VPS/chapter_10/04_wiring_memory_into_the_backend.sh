curl http://127.0.0.1:8000/chat -d '{"message": "My favorite color is teal."}'
# {"reply": "Got it — teal noted!", "conversation_id": 1}

curl http://127.0.0.1:8000/chat -d '{"message": "What did I just tell you?", "conversation_id": 1}'
# {"reply": "You told me your favorite color is teal.", "conversation_id": 1}
