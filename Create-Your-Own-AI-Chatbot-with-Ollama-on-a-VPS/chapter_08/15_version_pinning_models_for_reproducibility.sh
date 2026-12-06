ollama pull llama3.1:8b
ollama show llama3.1:8b --modelfile | grep FROM
# Note the sha256 digest, then reference it explicitly:
ollama pull llama3.1@sha256:abc123...
