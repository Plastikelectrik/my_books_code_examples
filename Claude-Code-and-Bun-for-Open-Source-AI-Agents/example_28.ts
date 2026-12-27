const issue = {
  url: "https://api.example/repos/o/r/issues/812",
  id: 1928371,
  node_id: "I_kwDOAAb3zs5",
  number: 812,
  title: "Crash when the config file is empty",
  user: {
    login: "ada",
    id: 583231,
    avatar_url: "https://avatars.example/u/583231?v=4",
    type: "User",
    site_admin: false,
  },
  labels: [
    { id: 208045946, name: "bug", color: "f29513" },
  ],
  comments: 2,
  created_at: "2027-01-12T09:12:44Z",
  updated_at: "2027-01-14T17:01:02Z",
};

const raw = JSON.stringify(issue, null, 2);
const useful = [
  `#${issue.number} ${issue.title}`,
  `by ${issue.user.login}, ${issue.created_at.slice(0, 10)}`,
  `labels: ${issue.labels.map((l) => l.name).join(", ")}`,
  `comments: ${issue.comments}`,
].join("\n");

const tokens = (text: string) =>
  Math.ceil(text.length / 4);
console.log(useful);
console.log(
  `raw: ${tokens(raw)}, useful: ${tokens(useful)}`,
);
