#!/bin/bash
# ready_for_chapter7.sh
echo "Checking readiness for the browser interface..."
python3 -c "from stt import transcribe; print('Whisper module OK')" 2>&1
python3 -c "from tts import synthesize; print('Piper module OK')" 2>&1
curl -sf http://127.0.0.1:11434/api/version > /dev/null && echo "Ollama OK" || echo "Ollama FAIL"
echo "If all three show OK, you're ready to continue to Chapter 7."
