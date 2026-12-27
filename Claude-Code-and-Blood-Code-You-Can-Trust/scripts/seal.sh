#!/usr/bin/env bash
# seal.sh make  : takes the fingerprints (a person does it)
# seal.sh check : has anybody touched anything?
set -euo pipefail
cd "$(dirname "$0")/.."

files() {
  find specs ch* seats -type f \
    \( -name '*_agreed_tests.blood' -o -path 'specs/*.md' \) \
    2>/dev/null | LC_ALL=C sort || true
}

case "${1:-check}" in
  make)
    files | xargs -d '\n' sha256sum > agreed.seal
    echo "sealed: $(wc -l < agreed.seal) files" ;;
  check)
    # Neither changed, nor deleted, nor added
    if files | xargs -d '\n' sha256sum | diff agreed.seal -
    then echo "the seal is intact"
    else echo "THE AGREEMENT HAS CHANGED" >&2; exit 1
    fi ;;
  *) echo "usage: seal.sh make|check" >&2; exit 2 ;;
esac
