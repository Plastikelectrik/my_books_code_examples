#!/bin/bash
# pipeline_snapshot.sh
echo "=== CPU ==="
nproc
echo "=== RAM ==="
free -h | grep Mem
echo "=== Disk ==="
df -h / | tail -1
echo "=== Ollama Model ==="
ollama list 2>/dev/null | grep llama3.2
echo "=== Whisper Cache ==="
du -sh ~/.cache/huggingface 2>/dev/null || echo "not yet cached"
