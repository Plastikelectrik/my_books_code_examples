import { run } from "../../kit/run";

/** What we use of the objects. The real ones have much more */
export interface Pod {
  metadata: {
    name: string;
    labels?: Record<string, string>;
  };
  spec: {
    nodeName?: string;
    containers: {
      name: string;
      image: string;
      resources?: { limits?: Record<string, string> };
    }[];
  };
  status: {
    phase: string;
    conditions?: {
      type: string;
      status: string;
      message?: string;
    }[];
    containerStatuses?: ContainerStatus[];
    initContainerStatuses?: ContainerStatus[];
  };
}
export interface ContainerStatus {
  name: string;
  ready: boolean;
  restartCount: number;
  state?: State;
  lastState?: State;
}
interface State {
  waiting?: { reason: string; message?: string };
  terminated?: {
    reason: string;
    exitCode: number;
    finishedAt?: string;
  };
  running?: { startedAt: string };
}
export interface Event {
  type: string;
  reason: string;
  message: string;
  count?: number;
  involvedObject: { kind: string; name: string };
}

const NAME = /^[a-z0-9]([a-z0-9.-]{0,251}[a-z0-9])?$/;

export function openCluster(options: {
  /** Always explicit: the active one may be production */
  context: string;
  namespace: string;
  bin?: string;
}) {
  const { context, namespace, bin = "kubectl" } = options;
  const checked = (name: string) => {
    if (!NAME.test(name))
      throw new Error(`Strange name: ${name}`);
    return name;
  };
  const where = [
    `--context=${context}`,
    `--namespace=${checked(namespace)}`,
    "--request-timeout=15s",
  ];
  async function kubectl(
    ...args: string[]
  ): Promise<string> {
    const command = [bin, ...where, ...args];
    const { code, out, err } = await run(command, {
      timeoutMs: 30_000,
    });
    if (code !== 0)
      throw new Error(`kubectl: ${err.trim()}`);
    return out;
  }
  const list = async <T>(
    kind: "pods" | "events",
  ): Promise<T[]> =>
    JSON.parse(await kubectl("get", kind, "-o", "json"))
      .items;

  return {
    pods: () => list<Pod>("pods"),
    events: () => list<Event>("events"),
    /** The last lines. With `previous`, of the one that died */
    logs: (
      pod: string,
      container: string,
      previous = false,
    ) =>
      kubectl(
        "logs",
        checked(pod),
        `--container=${checked(container)}`,
        "--tail=60",
        ...(previous ? ["--previous"] : []),
      ).catch(
        (error: Error) => `(no logs: ${error.message})`,
      ),
  };
}
export type Cluster = ReturnType<typeof openCluster>;
