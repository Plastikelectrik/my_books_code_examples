# ADR 0012: Cache carrier quotes in rates-worker

- Status: accepted
- Date: 2026-03-04
- Deciders: platform team

## Context
Carrier quote API p95 is 150-400 ms and rate
limited at 50 rps. tracking-api calls /quote on
every tracking page view.

## Decision
rates-worker caches quotes per (carrier, lane,
weight band) for 300 s. QUOTE_CACHE_TTL must be
> 0 in production.

## Consequences
- Quotes can be up to 5 minutes stale.
- Carrier rate limits are no longer a risk at
  current traffic.
- Disabling the cache in production is unsafe
  (see postmortem 2026-10-14).
