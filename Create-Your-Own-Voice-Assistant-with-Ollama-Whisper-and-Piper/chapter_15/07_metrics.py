# metrics.py — complete
import logging, json, time, sqlite3

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
voice_logger = logging.getLogger("voice.trace")
DB_PATH = "voice_assistant.db"

def log_turn(conversation_id, audio_bytes_len, transcript, reply):
    entry = {"conversation_id": conversation_id, "audio_bytes": audio_bytes_len,
             "transcript_preview": transcript[:80], "reply_preview": reply[:80],
             "timestamp": time.time()}
    voice_logger.info(json.dumps(entry))

def check_silent_failure_rate(hours=24):
    conn = sqlite3.connect(DB_PATH)
    row = conn.execute(
        "SELECT COUNT(*), SUM(transcript_empty) FROM turn_metrics "
        "WHERE created_at > datetime('now', '-' || ? || ' hours')", (hours,)).fetchone()
    conn.close()
    total, empty = row
    if not total:
        return None
    rate = (empty or 0) / total
    return f"WARNING: {rate:.0%} empty transcripts" if rate > 0.3 else None
