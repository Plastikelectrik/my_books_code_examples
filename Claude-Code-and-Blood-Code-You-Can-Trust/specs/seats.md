# Selling seats

Version 1. Agreed with the owner of the theater.

## Words
- *Order*: one person who wants one seat. It has a number that
  is never repeated. That number is also the key for the bank.
- *Hold*: the seat is kept while the person fills in the card.
- *Silence*: the bank has not answered. We do not know whether
  it has charged.

## Rules
S1. A seat that somebody keeps is not given to another.
S2. A hold lasts ten minutes. At minute ten it is free.
S3. From the moment in which the bank is asked, the seat waits
    until there is an answer. It does not run out.
S4. If the bank charged, the seat is sold. If it refused, it
    becomes free.
S5. Pressing "pay" again never charges again.
S6. After a power cut, everything goes on as it was written.

## Always true
A1. A seat never has two owners.
A2. Nobody is charged twice for one order.
A3. Nobody has paid and is left without a seat, except while
    we wait for the bank.
A4. What the program believes is what is written.

## We suppose
- The bank recognizes a key for longer than we take to ask.
- The disk keeps what it says that it has kept.
- There is one single program that sells.

## Not decided
- Returning a seat that has already been sold.
- What happens if the bank is silent for more than one day.
