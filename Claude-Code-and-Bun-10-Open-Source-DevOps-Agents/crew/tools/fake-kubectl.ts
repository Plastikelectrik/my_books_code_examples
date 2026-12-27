import { chmod } from "node:fs/promises";
import type { Event, Pod } from "../agents/doctor/kube";

const container = (
  name: string,
  image: string,
  memory = "256Mi",
) => ({
  name,
  image,
  resources: { limits: { memory } },
});

export const PODS: Pod[] = [
  {
    metadata: { name: "catalog-6c8d9f7b54-x2x9k" },
    spec: {
      nodeName: "node-3",
      containers: [
        container("catalog", "shop/catalog:3.1"),
      ],
    },
    status: {
      phase: "Running",
      containerStatuses: [
        {
          name: "catalog",
          ready: false,
          restartCount: 14,
          state: {
            waiting: { reason: "CrashLoopBackOff" },
          },
          lastState: {
            terminated: {
              reason: "OOMKilled",
              exitCode: 137,
            },
          },
        },
      ],
    },
  },
  {
    metadata: { name: "mailer-5f6b7c8d9-abcde" },
    spec: {
      nodeName: "node-1",
      containers: [
        container("mailer", "shop/mailer:2.O"),
      ],
    },
    status: {
      phase: "Pending",
      containerStatuses: [
        {
          name: "mailer",
          ready: false,
          restartCount: 0,
          state: {
            waiting: { reason: "ImagePullBackOff" },
          },
        },
      ],
    },
  },
  {
    metadata: { name: "web-7d9f8b6c5-qqqqq" },
    spec: {
      nodeName: "node-2",
      containers: [container("web", "shop/web:8.0")],
    },
    status: {
      phase: "Running",
      containerStatuses: [
        {
          name: "web",
          ready: true,
          restartCount: 0,
          state: {
            running: {
              startedAt: "2027-01-10T08:00:00Z",
            },
          },
        },
      ],
    },
  },
];

const event = (
  name: string,
  reason: string,
  message: string,
  count: number,
): Event => ({
  type: "Warning",
  reason,
  message,
  count,
  involvedObject: { kind: "Pod", name },
});

export const EVENTS: Event[] = [
  event(
    "catalog-6c8d9f7b54-x2x9k",
    "BackOff",
    "Back-off restarting failed container",
    61,
  ),
  event(
    "mailer-5f6b7c8d9-abcde",
    "Failed",
    "manifest for shop/mailer:2.O not found: manifest unknown",
    9,
  ),
];

const LOGS = `starting catalog 3.1
connected to database
loading 48211 products
`;

/** Writes a program that answers like kubectl, and logs calls */
export async function fakeKubectl(
  folder: string,
): Promise<string> {
  const bin = `${folder}/kubectl`;
  const items = (list: unknown[]) =>
    JSON.stringify({ items: list });
  await Bun.write(`${folder}/pods.json`, items(PODS));
  await Bun.write(`${folder}/events.json`, items(EVENTS));
  await Bun.write(`${folder}/logs.txt`, LOGS);
  await Bun.write(
    bin,
    `#!/bin/sh
here=$(dirname "$0")
echo "$@" >> "$here/calls.log"
case "$*" in
  *" get pods "*) cat "$here/pods.json";;
  *" get events "*) cat "$here/events.json";;
  *" logs "*) cat "$here/logs.txt";;
  *) echo "forbidden: $*" >&2; exit 1;;
esac
`,
  );
  await chmod(bin, 0o755);
  return bin;
}

if (import.meta.main) {
  const [, folder] = process.argv.slice(2);
  await fakeKubectl(folder ?? "samples/kube");
}
