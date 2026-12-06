# stock_import.py
import logging

logger = logging.getLogger(__name__)

def import_rows(rows):
    logger.info("Importing %d rows", len(rows))
    for line_no, row in enumerate(rows, start=1):
        logger.debug("Row %d: %r", line_no, row)
