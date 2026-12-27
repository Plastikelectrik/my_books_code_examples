FROM oven/bun:1.5.0 AS build
WORKDIR /app
COPY package.json bun.lock tsconfig.json bunfig.toml ./
RUN bun ci
COPY src ./src
RUN bun build --compile --minify src/main.ts \
  --outfile /pulseboard

FROM debian:stable-slim
RUN apt-get update \
  && apt-get install -y ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && useradd --system --uid 10001 pulseboard \
  && install -d -o pulseboard /data
COPY --from=build /pulseboard /usr/local/bin/pulseboard
USER pulseboard
ENV DB_PATH=/data/pulseboard.sqlite PORT=3000
VOLUME /data
EXPOSE 3000
CMD ["pulseboard"]
