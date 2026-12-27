rm -rf mono && mkdir -p mono/packages/core mono/apps/cli
cd mono

cat > package.json <<'JSON'
{
  "name": "taskforge",
  "private": true,
  "workspaces": ["packages/*", "apps/*"]
}
JSON

cat > packages/core/package.json <<'JSON'
{
  "name": "@taskforge/core",
  "version": "1.0.0",
  "type": "module",
  "exports": "./index.ts"
}
JSON

cat > packages/core/index.ts <<'TS'
export interface Task { id: number; title: string }
export const format = (t: Task) => `#${t.id} ${t.title}`;
TS

cat > apps/cli/package.json <<'JSON'
{
  "name": "@taskforge/cli",
  "type": "module",
  "scripts": { "start": "bun index.ts" },
  "dependencies": { "@taskforge/core": "workspace:*" }
}
JSON

cat > apps/cli/index.ts <<'TS'
import { format } from "@taskforge/core";
console.log(format({ id: 1, title: "Code is shared" }));
TS

bun install --silent
bun run --cwd apps/cli start
