# Receipt Reader

Reads photos of tickets from a trip and makes one list of expenses.

## What it does

1. Reads every `*.jpg` in the `folder` of `trip.toml`.
2. For each photo, asks the model two small questions:
   - copy the lines of the ticket (a list of strings);
   - point to the line with the shop, the date and the total.
3. Python takes the text from the copied lines, reads the amounts and dates
   with regular expressions, and checks them against the rest of the ticket.
4. Tickets that pass go into the report. Tickets with doubts go to
   "LOOK AT THESE" and are not counted.
5. Writes `trip.csv`, with formula characters protected.

## What the model may decide

- the line numbers (shop, date, total);
- the category (food, transport, hotel, culture, other).

## What the model must not decide

- the amounts, the dates and the currency: Python reads them from the copied text;
- whether a total is right: Python looks for the total among the other amounts
  of the ticket (twice, a sum, or a change);
- whether a ticket is clear: a doubt always beats a guess.

## Rules that stop a wrong total

- a total must appear in the ticket, or be a sum or a change of its amounts;
- a date must be inside the trip (`start` to `end`);
- one currency only, EUR, GBP or USD with a rate in `trip.toml`;
- a repeated line in a copy means an unreadable picture;
- two tickets with the same day, amount and currency are marked as possible copies.

## Done when

- `python -m receipt_reader receipt_reader/trip.toml` runs in under 10 minutes;
- the blurred ticket is in "LOOK AT THESE", not in the total;
- every clear ticket shows the amount that is printed on the photo;
- pytest covers the checks (no model needed).
