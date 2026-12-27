FROM oven/bun:1.5 AS base
WORKDIR /app

# Stage 1: all the dependencies, to build and test
FROM base AS build
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun check && bun test
RUN bun build --target=bun --production \
      --outdir=dist ./src/server.ts

# Stage 2: only what is needed to run
FROM base AS release
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
RUN mkdir -p /data && chown bun:bun /data
USER bun
EXPOSE 3000
WORKDIR /app/dist
CMD ["bun", "server.js"]
