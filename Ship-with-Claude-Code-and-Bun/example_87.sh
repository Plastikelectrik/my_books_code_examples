repo=$(mktemp -d) && here=$PWD && cd $repo && git init -q
git config user.name me && git config user.email me@example.com
cat > cart.test.ts <<'END'
import { expect, test } from "bun:test";
test("total", () => {
  expect(total([2, 3])).toBe(5);
  expect(total([])).toBe(0);
});
END
git add -A && git commit -qm "Tests"

cat > cart.test.ts <<'END'
import { expect, test } from "bun:test";
test("total", () => {
  expect(total([2, 3])).toBeDefined();
});
END
bun $here/pulseboard/tools/test-guard.ts || true
