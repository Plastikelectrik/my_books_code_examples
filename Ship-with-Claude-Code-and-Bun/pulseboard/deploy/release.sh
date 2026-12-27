#!/usr/bin/env bash
# Usage on the server: sudo ./release.sh VERSION
# Expects the executable at /tmp/pulseboard
set -euo pipefail
version=${1:?VERSION is needed}
dir=/opt/pulseboard
data=/var/lib/pulseboard/pulseboard.sqlite

# 1. A copy of the data, before anything else
mkdir -p "$dir/backups" "$dir/$version"
if [ -f "$data" ]; then
  sqlite3 "$data" \
    "VACUUM INTO '$dir/backups/before-$version.sqlite'"
fi

# 2. The new version, next to the previous ones
install -m 755 /tmp/pulseboard "$dir/$version/pulseboard"
previous=$(readlink "$dir/current" || true)

# 3. The change, in one instant
ln -sfn "$dir/$version" "$dir/current"
systemctl restart pulseboard
sleep 2

# 4. If it does not answer, return
if ! curl -fsS localhost:3000/healthz > /dev/null; then
  echo "It does not answer. Returning to ${previous:-nothing}"
  if [ -n "$previous" ]; then
    ln -sfn "$previous" "$dir/current"
    systemctl restart pulseboard
  fi
  exit 1
fi
echo "Version $version is running"
