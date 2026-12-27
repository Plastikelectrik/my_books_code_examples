import { operate } from "./crew/agents/surgeon/surgeon";
import { scriptedEngine } from "./crew/kit/scripted";

const before = `FROM node:latest
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY . .
RUN npm install
RUN apt-get update && apt-get install -y curl
RUN npm run build
EXPOSE 8080
CMD ["node", "dist/server.js"]
`;
const careful = `FROM node:24.12-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24.12-slim
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY --from=build --chown=node /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
EXPOSE 8080
CMD ["node", "dist/server.js"]
`;
// It looks better, and it breaks whoever uses it
const careless = careful
  .replace("node:24.12-slim AS", "tiny-node:1.0 AS")
  .replace(" PORT=8080", "")
  .replace("EXPOSE 8080", "EXPOSE 3000");

const surgeon = (dockerfile: string) =>
  scriptedEngine({
    dockerfile,
    changes: [
      "Two stages",
      "Dependencies before the code",
    ],
    doubts: [
      "curl was removed: does any health check use it?",
    ],
  });

const bad = await operate(surgeon(careless), before);
console.log(`${bad.text}\n\n---\n`);
const good = await operate(surgeon(careful), before);
console.log(good.text.split("\n\n```")[0]);
