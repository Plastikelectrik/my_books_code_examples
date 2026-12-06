ollama show llama3.1:8b | grep -i context
# To run with an expanded context window for a single session:
ollama run llama3.1:8b --ctx-size 8192
