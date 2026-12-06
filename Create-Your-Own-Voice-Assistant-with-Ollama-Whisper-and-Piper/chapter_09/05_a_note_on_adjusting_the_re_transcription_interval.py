import os
PARTIAL_INTERVAL = float(os.environ.get("PARTIAL_TRANSCRIBE_INTERVAL", "1.0"))

# In transcribe_periodically():
await asyncio.sleep(PARTIAL_INTERVAL)
