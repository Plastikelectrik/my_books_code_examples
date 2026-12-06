import logging
import traceback

logger = logging.getLogger("jobs")

def notify_failure(job: str, details: str) -> None:
    # In production: send an email (Chapter 23) or post to
    # the team chat through its webhook API (Chapter 24).
    print(f"ALERT: {job} failed\n{details.splitlines()[-1]}")

def run_job(name, func) -> int:
    try:
        func()
        logger.info("%s finished", name)
        return 0
    except Exception:
        logger.exception("%s failed", name)
        notify_failure(name, traceback.format_exc())
        return 1

def nightly_import():
    raise ValueError("stock file has no header row")

run_job("nightly-import", nightly_import)
