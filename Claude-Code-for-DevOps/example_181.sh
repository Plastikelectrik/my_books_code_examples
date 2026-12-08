#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 181
# down.sh - delete the lab cluster and outputs
set -euo pipefail
kind delete cluster --name lab
rm -rf tf/out tf/.terraform tf/terraform.tfstate* \
  reports ci/build.log
echo "Lab removed."
