import { Suspended } from "../safety/gate";
import { Diverged, Uncertain } from "./journal";
import type { Job, Queue } from "./queue";

export type Handler = (
  job: Job,
  signal: AbortSignal,
) => Promise<void>;

export interface WorkerOptions {
  queue: Queue;
  handlers: Record<string, Handler>;
  maxAttempts?: number;
  renewMs?: number;
  /** Chance, which a test can replace */
  random?(): number;
  log?(text: string): void;
}

/** Returns false if there was nothing to do */
export async function workOnce(
  options: WorkerOptions,
  signal?: AbortSignal,
): Promise<boolean> {
  const { queue, handlers, maxAttempts = 5 } = options;
  const { renewMs = 20_000, log = () => {} } = options;
  const { random = Math.random } = options;
  const claimed = queue.claim();
  if (!claimed) return false;
  const { job, lease } = claimed;

  const lost = new AbortController();
  const timer = setInterval(() => {
    if (!queue.renew(job.id, lease)) {
      lost.abort(
        new Error("Another worker has this job"),
      );
    }
  }, renewMs);
  const both = AbortSignal.any(
    signal ? [signal, lost.signal] : [lost.signal],
  );

  try {
    const handler = handlers[job.kind];
    if (!handler)
      throw new Error(`Unknown job: ${job.kind}`);
    await handler(job, both);
    queue.done(job.id, lease);
    log(`${job.id} done`);
  } catch (error) {
    const message = String(
      (error as Error).message ?? error,
    );
    if (error instanceof Suspended) {
      queue.wait(job.id, lease);
      log(`${job.id} waits for a person`);
    } else if (signal?.aborted) {
      // We are being closed: another will continue at once
      queue.retry(job.id, lease, 0, "interrupted");
      log(`${job.id} interrupted`);
    } else if (
      error instanceof Diverged ||
      error instanceof Uncertain ||
      job.attempts >= maxAttempts
    ) {
      // Repeating will not solve it
      queue.fail(job.id, lease, message);
      log(`${job.id} failed: ${message}`);
    } else {
      // 2, 4, 8... seconds, with some chance in between
      const wait = 1000 * 2 ** job.attempts;
      const delay = Math.round(wait * (1 + random()));
      queue.retry(job.id, lease, delay, message);
      log(`${job.id} will be repeated: ${message}`);
    }
  } finally {
    clearInterval(timer);
  }
  return true;
}
