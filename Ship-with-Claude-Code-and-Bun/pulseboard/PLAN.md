# Plan

Each step ends with `bun run verify` passing.

1. Data layer: migrations and store. (chapter 9)
   Proof: tests with an in-memory database.
2. API: create, list, and delete monitors. (chapter 10)
   Proof: tests through HTTP, including without a token.
3. Decision logic: when to open and close incidents.
   (chapter 11) Proof: a table of cases, no network.
4. Probe, alerts, and engine. (chapter 11)
   Proof: tests against a local server that fails on demand.
5. Status page with live updates. (chapter 12)
   Proof: tests of the HTML and the event stream, then a look
   in a real browser.

Riskiest: step 4. It joins the network, time, and data.
Keep each of them behind a parameter.
