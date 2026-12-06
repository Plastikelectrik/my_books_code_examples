curl http://127.0.0.1:11434/api/version
curl http://127.0.0.1:11434/api/generate -d '{"model":"llama3.1:8b","prompt":"hi"}'
curl http://127.0.0.1:11434/api/chat -d '{"model":"llama3.1:8b","messages":[...]}'
