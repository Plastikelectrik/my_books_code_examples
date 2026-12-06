# generate_latency_report.py
import sqlite3

def generate_report(hours=24):
    conn = sqlite3.connect("voice_assistant.db")
    rows = conn.execute(
        "SELECT AVG(whisper_ms), AVG(ollama_ms), AVG(piper_ms), COUNT(*) FROM turn_metrics "
        "WHERE created_at > datetime('now', '-' || ? || ' hours')", (hours,)
    ).fetchone()
    conn.close()
    whisper_avg, ollama_avg, piper_avg, count = rows
    if not count:
        print("No data in this window.")
        return
    total = (whisper_avg or 0) + (ollama_avg or 0) + (piper_avg or 0)
    print(f"Based on {count} turns in the last {hours}h:")
    print(f"  Whisper: {whisper_avg:.0f}ms")
    print(f"  Ollama:  {ollama_avg:.0f}ms")
    print(f"  Piper:   {piper_avg:.0f}ms")
    print(f"  Total:   {total:.0f}ms")
