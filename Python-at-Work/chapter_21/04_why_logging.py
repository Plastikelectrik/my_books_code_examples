import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)-8s %(message)s",
)

logging.info("Import started")
logging.warning("Row 1847: quantity 'twelve' skipped")
logging.debug("This is too detailed to show")
logging.info("Import finished: 2999 rows")
