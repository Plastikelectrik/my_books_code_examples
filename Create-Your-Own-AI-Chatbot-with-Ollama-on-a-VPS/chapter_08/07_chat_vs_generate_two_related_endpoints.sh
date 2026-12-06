curl http://127.0.0.1:11434/api/chat -d '{
  "model": "llama3.1:8b",
  "messages": [
    {"role": "system", "content": "You are a terse, helpful assistant."},
    {"role": "user", "content": "What year was the first VPS offered commercially?"}
  ],
  "stream": false
}'
