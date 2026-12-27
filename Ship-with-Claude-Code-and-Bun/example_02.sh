cat > cart.test.ts <<'END'
import { expect, test } from "bun:test";
test("adds", () => expect(2 + 3).toBe(5));
test("multiplies", () => expect(2 * 3).toBe(6));
test("rounds", () => expect(Math.round(2.5)).toBe(3));
END

echo "== person: lines with a passing test"
env -u CLAUDECODE -u AGENT \
  bun test ./cart.test.ts 2>&1 | grep -c "(pass)"
echo "== agent"
CLAUDECODE=1 bun test ./cart.test.ts 2>&1 |
  grep -c "(pass)" || true
