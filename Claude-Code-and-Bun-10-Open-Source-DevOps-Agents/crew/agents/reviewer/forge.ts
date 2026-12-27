export interface Place {
  /** https://api.github.com, or that of your own server */
  api: string;
  /** owner/name */
  repo: string;
  change: number;
  token: string;
  /** The account with which we write */
  user: string;
}
const MARK = "<!-- crew:reviewer -->";

interface Comment {
  id: number;
  body: string;
  user: { login: string };
}

export async function say(place: Place, text: string) {
  const { api, repo, change, token, user } = place;
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    throw new Error(`Strange repository: ${repo}`);
  }
  const call = async (
    method: string,
    path: string,
    data?: object,
  ) => {
    const response = await fetch(
      `${api}/repos/${repo}/${path}`,
      {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "User-Agent": "crew",
        },
        body: data && JSON.stringify(data),
        signal: AbortSignal.timeout(20_000),
      },
    );
    if (!response.ok) {
      throw new Error(
        `${method} ${path}: ${response.status}`,
      );
    }
    return response.json();
  };

  // Look for ours. The mark alone is not enough: see below
  let mine: Comment | undefined;
  for (let page = 1; !mine; page++) {
    const query = `per_page=100&page=${page}`;
    const path = `issues/${change}/comments?${query}`;
    const some = (await call("GET", path)) as Comment[];
    mine = some.find(
      (c) =>
        c.user.login === user && c.body.startsWith(MARK),
    );
    if (some.length < 100) break;
  }

  // Nobody is called by a robot, and no image is loaded
  const calm = text
    .replace(/@(?=\w)/g, "@\u200b")
    .replace(/!\[/g, "\\![");
  const body = `${MARK}\n${calm}`;
  if (mine?.body === body) return "nothing new";
  if (mine) {
    await call("PATCH", `issues/comments/${mine.id}`, {
      body,
    });
    return "updated";
  }
  await call("POST", `issues/${change}/comments`, {
    body,
  });
  return "written";
}
