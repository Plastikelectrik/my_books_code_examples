import type { Forge } from "./types";

export interface GitHubOptions {
  /** "owner/name" */
  repository: string;
  token: string;
  base?: string;
  api?: string;
}

export function createGitHub(
  options: GitHubOptions,
): Forge {
  const { repository, token, base = "main" } = options;
  const { api = "https://api.github.com" } = options;
  const [owner] = repository.split("/");

  async function call<T>(
    path: string,
    body?: object,
    signal = AbortSignal.timeout(30_000),
  ): Promise<T> {
    const response = await fetch(
      `${api}/repos/${repository}${path}`,
      {
        method: body ? "POST" : "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "caretaker",
        },
        ...(body && { body: JSON.stringify(body) }),
        signal,
      },
    );
    if (!response.ok) {
      const text = (await response.text()).slice(0, 300);
      throw new Error(
        `GitHub ${response.status}: ${text}`,
      );
    }
    return (await response.json()) as T;
  }

  return {
    async issue(number) {
      const issue = await call<{
        title: string;
        body: string | null;
        user: { login: string };
      }>(`/issues/${number}`);
      const { title, body, user } = issue;
      return {
        number,
        title,
        body: body ?? "",
        author: user.login,
      };
    },

    list: (number) =>
      call(`/issues/${number}/comments?per_page=100`),

    add: (number, body) =>
      call(`/issues/${number}/comments`, { body }),

    async propose({ branch, title, body }) {
      const head = encodeURIComponent(
        `${owner}:${branch}`,
      );
      const existing = await call<{ html_url: string }[]>(
        `/pulls?state=all&head=${head}`,
      );
      if (existing[0])
        return { url: existing[0].html_url };
      const created = await call<{ html_url: string }>(
        "/pulls",
        {
          title,
          body,
          head: branch,
          base,
        },
      );
      return { url: created.html_url };
    },
  };
}
