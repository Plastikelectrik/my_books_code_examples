---
description: Draft a blameless postmortem from
  incident notes, chat export and metrics.
argument-hint: "<incident-notes.md> [chat.txt]"
disable-model-invocation: true
allowed-tools: Read, Write, Bash(git log *),
  Bash(git show *)
---

Inputs: notes $0, chat export $1 (optional),
template docs/postmortems/template.md.

1. Build the timeline from notes and chat; every
   entry has a UTC time and a source.
2. Compute impact from the notes and, if
   available, SLO metrics for the window
   (Grafana MCP).
3. Explain the root cause as a chain: trigger,
   why it was possible, why it was not caught
   earlier, why recovery took the time it did.
4. Blameless language: describe actions and
   system conditions, never personal fault.
5. Propose action items in four types: prevent,
   detect, mitigate, process. Each specific,
   testable and small enough for one ticket.
   Mark owners as TBD.
6. List open questions for the review meeting.

Write docs/postmortems/<date>-<name>.md.
