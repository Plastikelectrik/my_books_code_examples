import logging
import os

level = os.environ.get("LOG_LEVEL", "INFO").upper()
logging.basicConfig(level=level)
logging.getLogger(__name__).debug("Only shown with DEBUG")
