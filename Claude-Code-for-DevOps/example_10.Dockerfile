# Book: Claude Code for DevOps — Example 10
FROM debian:bookworm-slim

ARG KUBECTL_VERSION=v1.33.0
ARG K8S_DL=https://dl.k8s.io/release
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       bash ca-certificates curl git jq unzip \
    && rm -rf /var/lib/apt/lists/*

# kubectl
RUN curl -fsSLo /usr/local/bin/kubectl \
      "$K8S_DL/$KUBECTL_VERSION/bin/linux/amd64/kubectl" \
    && chmod +x /usr/local/bin/kubectl

# Claude Code, installed for an unprivileged user
RUN useradd -m -s /bin/bash agent
USER agent
WORKDIR /home/agent/work
RUN curl -fsSL https://claude.ai/install.sh | bash
ENV PATH="/home/agent/.local/bin:${PATH}"

ENTRYPOINT ["claude"]
