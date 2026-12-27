import type { ContainerStatus, Event, Pod } from "./kube";

export type Illness =
  | "memory"
  | "crash"
  | "image"
  | "configuration"
  | "scheduling"
  | "not ready";

export interface Symptom {
  pod: string;
  container: string;
  illness: Illness;
  detail: string;
  /** The logs that are worth reading */
  logs: "current" | "previous" | "none";
}

const WAITING: Record<
  string,
  [Illness, Symptom["logs"]]
> = {
  CrashLoopBackOff: ["crash", "previous"],
  ImagePullBackOff: ["image", "none"],
  ErrImagePull: ["image", "none"],
  InvalidImageName: ["image", "none"],
  CreateContainerConfigError: ["configuration", "none"],
  CreateContainerError: ["configuration", "none"],
};

function ofContainer(
  pod: string,
  c: ContainerStatus,
): Symptom | null {
  const base = { pod, container: c.name };
  const { waiting, running } = c.state ?? {};
  const death =
    c.state?.terminated ?? c.lastState?.terminated;
  const isFalling =
    waiting?.reason === "CrashLoopBackOff";
  if (
    death?.reason === "OOMKilled" &&
    (isFalling || c.restartCount > 0)
  ) {
    const detail = `out of memory, ${c.restartCount} restarts`;
    return {
      ...base,
      illness: "memory",
      detail,
      logs: "previous",
    };
  }
  const known = WAITING[waiting?.reason ?? ""];
  if (known) {
    const code = death
      ? `, exit code ${death.exitCode}`
      : "";
    const detail = `${waiting!.reason}${code}`;
    return {
      ...base,
      illness: known[0],
      detail,
      logs: known[1],
    };
  }
  if (death && !running && death.exitCode !== 0) {
    const detail = `ended with ${death.exitCode}`;
    return {
      ...base,
      illness: "crash",
      detail,
      logs: "current",
    };
  }
  if (running && !c.ready) {
    const detail =
      "it runs, but it does not answer its probe";
    return {
      ...base,
      illness: "not ready",
      detail,
      logs: "current",
    };
  }
  return null;
}

export function examine(pods: Pod[]): Symptom[] {
  return pods.flatMap((pod): Symptom[] => {
    const { name } = pod.metadata;
    const { status } = pod;
    if (status.phase === "Succeeded") return [];
    const all = [
      ...(status.initContainerStatuses ?? []),
      ...(status.containerStatuses ?? []),
    ];
    if (status.phase === "Pending" && all.length === 0) {
      const scheduled = status.conditions?.find(
        (c) =>
          c.type === "PodScheduled" &&
          c.status === "False",
      );
      return [
        {
          pod: name,
          container: "",
          illness: "scheduling",
          detail:
            scheduled?.message ??
            "nobody has accepted it",
          logs: "none",
        },
      ];
    }
    return all.flatMap((c) => ofContainer(name, c) ?? []);
  });
}

/** Ten copies with the same illness are one patient */
export function group(symptoms: Symptom[]): Symptom[][] {
  const groups = new Map<string, Symptom[]>();
  for (const s of symptoms) {
    // web-7d9f8b6c5-x2x9k belongs to web
    const app = s.pod.replace(
      /(-[a-z0-9]{8,10})?-[a-z0-9]{5}$/,
      "",
    );
    const key = `${app}/${s.container}/${s.illness}`;
    groups.set(key, [...(groups.get(key) ?? []), s]);
  }
  return [...groups.values()].sort(
    (a, b) => b.length - a.length,
  );
}

export const eventsOf = (events: Event[], pod: string) =>
  events
    .filter(
      (e) =>
        e.involvedObject.name === pod &&
        e.type !== "Normal",
    )
    .map(
      (e) => `${e.count ?? 1}x ${e.reason}: ${e.message}`,
    )
    .slice(-8);
