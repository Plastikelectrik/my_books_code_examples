type Upload =
  | { status: "waiting" }
  | { status: "sending"; percent: number }
  | { status: "ready"; url: string }
  | { status: "failed"; reason: string };

function describe(upload: Upload): string {
  switch (upload.status) {
    case "waiting":
      return "In the queue";
    case "sending":
      return `Sending: ${upload.percent}%`;
    case "ready":
      return `Available at ${upload.url}`;
    case "failed":
      return `It failed: ${upload.reason}`;
    default:
      upload satisfies never;
      throw new Error("Unknown state");
  }
}

console.log(describe({ status: "sending", percent: 40 }));
console.log(
  describe({ status: "ready", url: "/files/7" }),
);
