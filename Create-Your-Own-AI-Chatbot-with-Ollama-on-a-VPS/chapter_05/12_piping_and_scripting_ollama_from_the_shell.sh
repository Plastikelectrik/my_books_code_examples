ollama run llama3.1:8b "Summarize this in one sentence: the quick brown fox jumps over the lazy dog"
# Or pipe file content in directly:
cat notes.txt | ollama run llama3.1:8b "Summarize the following notes:"
