# Decisions

Newest first. Do not delete: if a decision changes, add a new
one that mentions it.

## 3. The page is written on the server, without a framework

It has to work when everything else fails. A visitor may have
a bad connection, or JavaScript disabled. We give up rich
interaction, which this page does not need.

## 2. Times are integers in milliseconds

We compare and subtract them constantly, and `Date.now()`
returns them like this. We give up readable values in the
database. SQLite can convert them:
`datetime(checked_at / 1000, 'unixepoch')`.

## 1. Two failures open an incident, not one or three

One gives false alarms because of short network problems. With
three, and an interval of one minute, we would find out too
late for a shop. We accept a delay of one interval.
