python3 -m venv venv && source venv/bin/activate
pip install faster-whisper
python3 transcribe_test.py
python3 benchmark_whisper.py
