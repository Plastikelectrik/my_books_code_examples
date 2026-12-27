function isPrivate(url: string): boolean {
  const { hostname } = new URL(url);
  return (
    hostname === "localhost" ||
    hostname.startsWith("127.") ||
    hostname.startsWith("10.") ||
    hostname.startsWith("192.168.")
  );
}

for (const url of [
  "http://localhost/",
  "http://10.0.0.5/",
  "http://169.254.169.254/",
  "http://172.20.1.1/",
  "http://[::1]/",
  "http://[::ffff:10.0.0.5]/",
  "http://0.0.0.0/",
  "http://intranet.example.com/",
]) {
  const verdict = isPrivate(url) ? "blocked" : "ALLOWED";
  console.log(verdict.padEnd(8), url);
}
