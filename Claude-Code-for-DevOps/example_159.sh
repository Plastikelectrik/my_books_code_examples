#!/usr/bin/env bash
# Book: Claude Code for DevOps — Example 159
# install-claude-apt.sh - Debian/Ubuntu, stable
set -euo pipefail

sudo install -d -m 0755 /etc/apt/keyrings
sudo curl -fsSL \
  https://downloads.claude.ai/keys/claude-code.asc \
  -o /etc/apt/keyrings/claude-code.asc
gpg --show-keys /etc/apt/keyrings/claude-code.asc

repo="https://downloads.claude.ai/claude-code/apt"
echo "deb [signed-by=/etc/apt/keyrings/claude-code.asc] \
$repo/stable stable main" \
  | sudo tee /etc/apt/sources.list.d/claude-code.list
sudo apt update
sudo apt install -y claude-code
