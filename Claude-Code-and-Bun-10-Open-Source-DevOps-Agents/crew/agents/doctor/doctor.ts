import type { Outcome } from "../../kit/cli";
import {
  CITATION,
  RULES,
  createDossier,
} from "../../kit/dossier";
import type { Engine } from "../../kit/engine";
import type { Cluster, Pod } from "./kube";
import {
  type Symptom,
  eventsOf,
  examine,
  group,
} from "./symptoms";

const ROLE = `You diagnose a problem in Kubernetes for the
person on call. It may be three in the morning: be brief.

${RULES}

- Distinguish the cause from the symptom. "It restarts" is a
  symptom.
- If the logs show that another service is failing, say so: the
  patient may be another one.
- "action" is what a person should do. If there are several
  options, give the one that is easiest to undo.
- "confidence" is low if you had to suppose something.`;

const SHAPE = {
  type: "object",
  fields: {
    cause: {
      type: "string",
      about: "one or two sentences",
    },
    action: {
      type: "string",
      about: "one or two sentences",
    },
    confidence: {
      type: "string",
      enum: ["low", "medium", "high"],
    },
    proof: { type: "array", max: 4, items: CITATION },
  },
} as const;

const MOST = 5;

function sheet(
  pod: Pod,
  { container, detail }: Symptom,
): string {
  const spec = pod.spec.containers.find(
    (c) => c.name === container,
  );
  return [
    `pod: ${pod.metadata.name}`,
    `node: ${pod.spec.nodeName ?? "none"}`,
    `container: ${container || "-"}`,
    `image: ${spec?.image ?? "-"}`,
    `limits: ${JSON.stringify(spec?.resources?.limits ?? {})}`,
    `state: ${detail}`,
  ].join("\n");
}

export async function diagnose(
  engine: Engine,
  cluster: Cluster,
): Promise<Outcome> {
  const [pods, events] = await Promise.all([
    cluster.pods(),
    cluster.events(),
  ]);
  const patients = group(examine(pods));
  if (patients.length === 0) {
    const text = `${pods.length} pods, and all are well.`;
    return { ok: true, text };
  }

  const reports: string[] = [];
  for (const patient of patients.slice(0, MOST)) {
    const [first] = patient as [Symptom];
    const pod = pods.find(
      (p) => p.metadata.name === first.pod,
    )!;
    const dossier = createDossier();
    dossier.add("sheet of the pod", sheet(pod, first));
    const notes = eventsOf(events, first.pod);
    if (notes.length)
      dossier.add("events", notes.join("\n"));
    if (first.logs !== "none") {
      const isPrevious = first.logs === "previous";
      const { pod, container } = first;
      const logs = await cluster.logs(
        pod,
        container,
        isPrevious,
      );
      dossier.add(`logs (${first.logs})`, logs, 5000);
    }

    const title = `### ${first.pod} (${first.illness})`;
    const count =
      patient.length > 1
        ? `${patient.length} pods with the same.`
        : "";
    const { value } = await engine.ask({
      role: ROLE,
      task: `${count}\n\n${dossier.render()}`,
      shape: SHAPE,
    });
    const faults = dossier.unfounded(value.proof);
    // Without proof, the table of symptoms speaks alone
    const body = faults.length
      ? [
          `**Symptom:** ${first.detail}`,
          "No diagnosis: the evidence did not support it.",
          ...notes.slice(-2).map((n) => `> ${n}`),
        ]
      : [
          `**Cause (${value.confidence}):** ${value.cause}`,
          ...value.proof.map((p) => `> ${p.quote}`),
          `**You could:** ${value.action}`,
        ];
    reports.push(
      [title, count, ...body]
        .filter(Boolean)
        .join("\n\n"),
    );
  }
  const more = patients.length - MOST;
  if (more > 0)
    reports.push(`And ${more} more problems.`);
  return {
    ok: false,
    text: reports.join("\n\n"),
    data: patients.map(([s]) => s),
  };
}
