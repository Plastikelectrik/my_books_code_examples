export async function api<T = void>(
  method: string,
  path: string,
  body?: object,
): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;
  if (!res.ok)
    throw new Error(data?.error ?? "Request failed");
  return data as T;
}

/** Calls onChange when it connects and after each change */
export function watchProject(
  id: number,
  onChange: () => void,
) {
  let socket: WebSocket;
  let attempts = 0;
  let stopped = false;

  function open() {
    const url = new URL(
      `/api/projects/${id}/live`,
      location.href,
    );
    url.protocol = url.protocol.replace("http", "ws");
    socket = new WebSocket(url);
    socket.onopen = () => {
      attempts = 0;
      onChange();
    };
    socket.onmessage = onChange;
    socket.onclose = () => {
      if (stopped) return;
      const delay = Math.min(
        30_000,
        500 * 2 ** attempts++,
      );
      setTimeout(open, delay * (0.5 + Math.random() / 2));
    };
  }

  open();
  return () => {
    stopped = true;
    socket.close();
  };
}
