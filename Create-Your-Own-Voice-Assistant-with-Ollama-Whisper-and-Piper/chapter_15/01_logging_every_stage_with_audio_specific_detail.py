import logging, json, time

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
voice_logger = logging.getLogger("voice.trace")

def log_turn(conversation_id, audio_bytes_len, transcript, reply, timings):
    entry = {
        "conversation_id": conversation_id,
        "audio_bytes": audio_bytes_len,
        "transcript_length": len(transcript),
        "transcript_preview": transcript[:80],
        "reply_length": len(reply),
        "timings": timings,
        "timestamp": time.time(),
    }
    voice_logger.info(json.dumps(entry))
