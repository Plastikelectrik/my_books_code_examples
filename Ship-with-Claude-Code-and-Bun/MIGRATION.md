# From callbacks to promises

| Module   | State   | Notes                            |
| -------- | ------- | -------------------------------- |
| users    | done    |                                  |
| invoices | done    | the PDF still uses a callback    |
| mail     | working | 2 of 5 functions                 |
| reports  | pending | depends on mail                  |

## Lessons

- `queue.push` calls its callback twice when it fails. Wrap it
  with a flag. See users.ts, line 41.

## Next step

mail.ts: function sendBatch. The test "retries once" fails.
