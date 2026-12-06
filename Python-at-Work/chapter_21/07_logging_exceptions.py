import logging

logging.basicConfig(level=logging.INFO,
                    format="%(levelname)s %(message)s")
logger = logging.getLogger("import")

try:
    qty = int("twelve")
except ValueError:
    logger.exception("Could not parse quantity")
