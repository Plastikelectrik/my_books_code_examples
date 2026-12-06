# Requesting a model that isn't downloaded:
curl http://127.0.0.1:11434/api/generate -d '{"model": "not-a-real-model", "prompt": "hi"}'
# {"error":"model \"not-a-real-model\" not found, try pulling it first"}

# Malformed JSON body:
curl http://127.0.0.1:11434/api/generate -d 'not json at all'
# {"error":"invalid character 'o' in literal null..."}
