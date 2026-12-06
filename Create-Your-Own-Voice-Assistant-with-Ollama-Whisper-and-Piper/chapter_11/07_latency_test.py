# latency_test.py
import time, statistics

def run_latency_trials(audio_path, trials=5):
    whisper_times, ollama_times, piper_times, totals = [], [], [], []
    for i in range(trials):
        t0 = time.time()
        text = transcribe(audio_path)
        t1 = time.time()
        reply = ask_ollama(text)
        t2 = time.time()
        synthesize(reply)
        t3 = time.time()

        whisper_times.append(t1 - t0)
        ollama_times.append(t2 - t1)
        piper_times.append(t3 - t2)
        totals.append(t3 - t0)

    print(f"Whisper: {statistics.mean(whisper_times):.2f}s avg")
    print(f"Ollama:  {statistics.mean(ollama_times):.2f}s avg")
    print(f"Piper:   {statistics.mean(piper_times):.2f}s avg")
    print(f"Total:   {statistics.mean(totals):.2f}s avg ({statistics.stdev(totals):.2f}s stdev)")
