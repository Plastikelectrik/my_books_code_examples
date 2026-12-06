import logging

def setup_logging(verbosity: int) -> None:
    level = {0: logging.WARNING, 1: logging.INFO}.get(
        verbosity, logging.DEBUG)
    logging.basicConfig(level=level,
                        format="%(levelname)s %(message)s")

setup_logging(1)
logging.info("visible with -v")
logging.debug("needs -vv")
