export type Settled<T> =
  { ok: true; value: T } | { ok: false; error: Error };

/**
 * Applies a function to a list, with a maximum of `limit` at
 * the same time. The results keep the order of the list, and
 * the failure of one does not cancel the others.
 */
export async function pool<T, R>(
  items: readonly T[],
  limit: number,
  work: (item: T, index: number) => Promise<R>,
  signal?: AbortSignal,
): Promise<Settled<R>[]> {
  const results: Settled<R>[] = [];
  let next = 0;

  async function worker() {
    while (next < items.length) {
      signal?.throwIfAborted();
      const index = next++;
      try {
        const value = await work(items[index]!, index);
        results[index] = { ok: true, value };
      } catch (cause) {
        signal?.throwIfAborted();
        const error =
          cause instanceof Error
            ? cause
            : new Error(String(cause));
        results[index] = { ok: false, error };
      }
    }
  }
  const count = Math.min(limit, items.length);
  await Promise.all(
    Array.from({ length: count }, worker),
  );
  return results;
}
