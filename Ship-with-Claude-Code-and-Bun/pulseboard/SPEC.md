# Pulseboard

Checks websites, alerts on outages, and publishes a
status page.

## Behavior

1. An administrator adds a monitor: a name, a URL, and an
   interval from 30 seconds to 1 hour.
2. Each monitor is checked at its interval. A check succeeds
   when the site answers within 5 seconds with a status code
   from 200 to 399.
3. Two failed checks in a row open an incident. One failure
   alone does not.
4. The first successful check closes the incident.
5. Opening and closing an incident each send one webhook.
6. The status page is public. It shows each monitor, its state,
   its uptime over 24 hours, and recent incidents. It updates
   without reloading. A monitor that has not yet had a
   successful check in the last 24 hours, and has no open
   incident, is shown as "Checking".
7. An administrator can pause a monitor. While it is paused, it
   is not visited, and the page shows "Paused". Pausing closes
   its open incident without sending a webhook. When it is
   resumed, it is visited immediately.

## Limits

- One process, one SQLite file, up to 200 monitors.
- Checks are deleted after 30 days. Incidents are kept.
- At most 5 checks run at the same time.

## Security

- Adding or deleting a monitor requires the admin token.
- URLs must be http or https and must not point to a private
  network.
- Webhooks are signed so that the receiver can verify them.

## Out of scope

User accounts, email, checks from several regions, and any
check other than HTTP.
