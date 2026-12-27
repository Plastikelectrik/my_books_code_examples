#!/usr/bin/env bash
# Before accepting "it is finished", we look
input=$(cat)
cd "${CLAUDE_PROJECT_DIR:-.}"

# If it comes from another refusal of ours, let it finish and
# speak with the person, instead of going round for ever
case "$input" in
  *'"stop_hook_active":true'* | *'"stop_hook_active": true'*)
    exit 0 ;;
esac

why() { grep -m1 -E "rejected|fail " /tmp/done.log; }
fail() { echo "Not finished: $1" >&2; exit 2; }

blood check > /tmp/done.log 2>&1 ||
  fail "blood check says: $(why)"
[ ! -f agreed.seal ] ||
  bash scripts/seal.sh check > /dev/null 2>&1 ||
  fail "the agreed files have changed. Put them back."
blood test ${DONE_TESTS:-} > /tmp/done.log 2>&1 ||
  fail "blood test says: $(why)"
exit 0
