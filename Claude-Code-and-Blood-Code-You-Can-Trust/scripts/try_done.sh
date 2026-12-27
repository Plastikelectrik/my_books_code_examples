set -u
export DONE_TESTS=ch05
echo '{"stop_hook_active":false}' | bash scripts/done.sh
echo "all green   -> $?"

export DONE_TESTS=broken/refund.blood
echo '{"stop_hook_active":false}' | bash scripts/done.sh 2>&1 |
  head -1 | cut -c1-40
echo "a red one   -> ${PIPESTATUS[1]}"

echo '{"stop_hook_active":true}' | bash scripts/done.sh
echo "second time -> $?"
