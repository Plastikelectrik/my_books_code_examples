import express from "express";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const app = express();
app.use(express.json());

app.get("/hash/:text", (req, res) => {
  const hash = createHash("sha256").update(
    req.params.text,
  );
  res.json({ hash: hash.digest("hex").slice(0, 12) });
});

app.post("/echo", (req, res) => {
  res.status(201).json(req.body);
});

const server = app.listen(0, async () => {
  const { port } = server.address() as { port: number };
  const base = `http://localhost:${port}`;

  console.log(
    await (await fetch(`${base}/hash/bun`)).json(),
  );
  const echo = await fetch(`${base}/echo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: '{"works":true}',
  });
  console.log(echo.status, await echo.json());

  const own = await readFile(import.meta.path, "utf8");
  console.log("reads files:", own.includes("express"));
  server.close();
});
