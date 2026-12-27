#!/bin/sh
# Save as .githooks/pre-commit and make it executable.
# Activate it with: git config core.hooksPath .githooks
set -e
bun fmt --staged
bun lint --staged
bun check
