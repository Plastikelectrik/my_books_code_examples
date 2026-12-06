# stock_import_logged.py
import logging

logger = logging.getLogger("stock_import")

def parse_row(row: str) -> tuple[str, int]:
    code, qty_text = row.split(",")
    return code.strip(), int(qty_text)

def run_import(rows, stock):
    logger.info("Import started: %d rows", len(rows))
    ok = 0
    for line_no, row in enumerate(rows, start=1):
        try:
            code, qty = parse_row(row)
        except ValueError:
            logger.warning("Line %d skipped: %r", line_no, row)
            continue
        if code not in stock:
            logger.error("Line %d: unknown product %s",
                         line_no, code)
            continue
        stock[code] += qty
        ok += 1
        logger.debug("Line %d: %s +%d", line_no, code, qty)
    logger.info("Import finished: %d ok, %d problems",
                ok, len(rows) - ok)
    return stock

if __name__ == "__main__":
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)-7s %(message)s",
        datefmt="%H:%M:%S",
    )
    stock = {"WRAP-500": 40, "TAPE-48": 15}
    run_import(["WRAP-500,12", "TAPE-48,x", "PALLET-X,5"],
               stock)
