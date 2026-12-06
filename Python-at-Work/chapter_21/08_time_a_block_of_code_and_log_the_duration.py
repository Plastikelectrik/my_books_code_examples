import logging
import time
from contextlib import contextmanager

logging.basicConfig(level=logging.INFO, format="%(message)s")
logger = logging.getLogger("timing")

@contextmanager
def timed(step):
    start = time.perf_counter()
    yield
    logger.info("%s took %.2f s", step,
                time.perf_counter() - start)

with timed("load orders"):
    time.sleep(0.25)
