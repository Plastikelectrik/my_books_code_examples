import logging
import uuid

run_id = uuid.uuid4().hex[:8]
logging.basicConfig(
    level=logging.INFO,
    format=f"%(asctime)s [{run_id}] %(levelname)s %(message)s",
)
logging.info("Job started")
