cd crew && mkdir -p samples/docker
cat > samples/docker/Dockerfile <<'END'
FROM node:latest
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY . .
RUN npm install
RUN apt-get update && apt-get install -y curl
RUN npm run build
EXPOSE 8080
CMD ["node", "dist/server.js"]
END
cat > /tmp/diagnose.ts <<'END'
import { examine, score } from "/PWD/agents/surgeon/findings";
const text = await Bun.file("samples/docker/Dockerfile").text();
const all = await examine(text);
for (const f of all.sort((a, b) => a.line - b.line)) {
  const message = f.message.split(". ")[0]!.slice(0, 44);
  console.log(`${f.line}  ${f.rule.padEnd(7)} ${message}`);
}
console.log("score:", score(all));
END
sed -i "s#/PWD#$PWD#" /tmp/diagnose.ts && bun /tmp/diagnose.ts
