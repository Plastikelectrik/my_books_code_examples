curl -N http://127.0.0.1:8000/chat/stream -d '{"message": "Count from 1 to 5."}'
# -N disables curl’s output buffering so you see text arrive gradually
