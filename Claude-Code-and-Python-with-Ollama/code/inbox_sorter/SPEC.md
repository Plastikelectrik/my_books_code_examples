# Inbox Sorter

What for: to see in one minute which messages wait for me.
For whom: a person with forty messages after a weekend.

## Rules
1. It reads a folder of .eml files. It changes nothing in it.
2. Groups: careful, waiting, look, to know, newsletters.
3. Each message in "waiting" shows the sentence that asks.
   The sentence is copied by Python, not written by a model.
4. Suspicious signs are found by rules, before the model.
5. No message disappears. A broken one goes to "look".

## Not included
Answering, deleting, moving, or connecting to the mail server.

## Limits
- Expensive error: a request that is not seen on the screen.
  None in the 22 known messages.
- Annoying error: a message in the wrong group. At most 4.
