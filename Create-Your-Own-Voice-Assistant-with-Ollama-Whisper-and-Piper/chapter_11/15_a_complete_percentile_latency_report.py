import sqlite3, statistics

def percentile_report(hours=24):
    conn = sqlite3.connect("voice_assistant.db")
    rows = conn.execute(
        "SELECT whisper_ms + ollama_ms + piper_ms FROM turn_metrics "
        "WHERE created_at > datetime('now', '-' || ? || ' hours')", (hours,)
    ).fetchall()
    conn.close()
    totals = sorted(r[0] for r in rows)
    if not totals:
        print("No data.")
        return
    def pct(p):
        idx = int(len(totals) * p / 100)
        return totals[min(idx, len(totals)-1)]
    print(f"p50: {pct(50)}ms   p95: {pct(95)}ms   p99: {pct(99)}ms")
