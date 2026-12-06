curl http://127.0.0.1:11434/api/generate -d '{
  "model": "llama3.1:8b",
  "prompt": "Extract the name and age from: John is 34 years old. Respond as JSON with keys name and age.",
  "format": "json",
  "stream": false
}'
# {"response": "{\"name\": \"John\", \"age\": 34}", "done": true}
