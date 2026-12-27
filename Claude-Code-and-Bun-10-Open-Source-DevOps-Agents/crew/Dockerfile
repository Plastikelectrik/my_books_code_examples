FROM oven/bun:1.5.0-debian
USER root
RUN apt-get update \
  && apt-get install -y --no-install-recommends git=1:2.* \
     ca-certificates=2* curl=8.* \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /crew
RUN chown bun:bun /crew
USER bun
COPY --chown=bun:bun package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY --chown=bun:bun . .
ENV DISABLE_AUTOUPDATER=1
ENTRYPOINT ["bun"]
