#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 172
# up.sh - create a kind cluster for the lab
set -euo pipefail

cat > /tmp/kind-lab.yaml <<'EOF'
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
name: lab
nodes:
  - role: control-plane
  - role: worker
    labels:
      tier: general
EOF

kind create cluster --config /tmp/kind-lab.yaml
kubectl config use-context kind-lab
kubectl create namespace shop
kubectl create namespace tools
echo "Lab ready. Context: kind-lab"
