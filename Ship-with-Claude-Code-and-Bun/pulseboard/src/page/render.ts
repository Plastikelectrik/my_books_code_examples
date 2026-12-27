import type { Incident, MonitorStatus } from "../types";

export interface BoardData {
  monitors: MonitorStatus[];
  incidents: (Incident & { name: string })[];
}

const html = Bun.escapeHTML;

const LABEL = {
  up: "Operational",
  down: "Down",
  unknown: "Checking",
  paused: "Paused",
} as const;

function when(time: number): string {
  const iso = new Date(time).toISOString();
  const text = iso.slice(0, 16).replace("T", " ");
  return `<time datetime="${iso}">${text} UTC</time>`;
}

/** Never rounds up to 100%: that would hide an outage */
export function percent(share: number | null): string {
  if (share === null) return "–";
  return `${(Math.floor(share * 10_000) / 100).toFixed(2)}%`;
}

function headline(monitors: MonitorStatus[]) {
  const down = monitors.filter(
    (m) => m.status === "down",
  );
  if (monitors.length === 0)
    return ["unknown", "No monitors yet"];
  if (down.length === 0)
    return ["up", "All systems operational"];
  const names =
    down.length === 1 ? "service" : "services";
  return ["down", `${down.length} ${names} down`];
}

/** The part of the page that changes */
export function renderBoard(data: BoardData): string {
  const [state, title] = headline(data.monitors);

  const monitors = data.monitors.map(
    (m) => `<li class="${m.status}">
  <span class="name">${html(m.name)}</span>
  <span class="uptime">${percent(m.uptime)}</span>
  <span class="state">${LABEL[m.status]}</span>
</li>`,
  );
  const incidents = data.incidents.map(
    (i) => `<li>
  <strong>${html(i.name)}</strong> ${html(i.reason)}<br>
  ${when(i.startedAt)} –
  ${i.endedAt ? when(i.endedAt) : "<em>ongoing</em>"}
</li>`,
  );

  return `<h1 class="${state}">${title}</h1>
<h2>Services <small>uptime, last 24 hours</small></h2>
<ul class="monitors">${monitors.join("\n")}</ul>
<h2>Recent incidents</h2>
${
  incidents.length > 0
    ? `<ul class="incidents">${incidents.join("\n")}</ul>`
    : "<p>None. Long may it last.</p>"
}`;
}

export function renderPage(board: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Service status</title>
<link rel="stylesheet" href="/style.css">
<script src="/live.js" defer></script>
</head>
<body>
<main id="board" aria-live="polite">
${board}
</main>
<footer id="connection">Reload to see changes</footer>
</body>
</html>`;
}
