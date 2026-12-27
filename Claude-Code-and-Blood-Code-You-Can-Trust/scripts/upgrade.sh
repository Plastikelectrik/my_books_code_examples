set -u
export BLOOD_PKG_ALLOW_LOCAL=1   # only for this test
place=$(mktemp -d)
save() { # save the library, and put a tag on it
  git add . && git -c user.name=x -c user.email=x@x.org \
    commit -qm "$1" && git tag "$1"
}
mkdir "$place/roundel" && cd "$place/roundel" && git init -q .
echo 'Package { name: "roundel" }' > package.blood
cat > roundel.blood <<'END'
namespace roundel

/// 1234 -> "12.34"
pub fn money(cents: u64) -> str {
    let rest = cents % 100
    let zero = if rest < 10 { "0" } else { "" }
    "${cents / 100}.$zero$rest"
}
END
save v0.1.0
# A year later: "minor improvements"
sed -i 's/-> str {/-> str needs { std.sys.Net } {/' roundel.blood
save v0.2.0

cd "$place" && blood new bill > new.log && cd bill
blood pkg add "file://$place/roundel" --tag=v0.1.0 \
  --name=roundel > add.log
cat > main.blood <<'END'
namespace bill

pub fn main() needs { std.sys.Stdio }
    fails { std.sys.IoError }
{
    std.sys.Stdio.write_out("${roundel.money(1234)}\n")?
}
END
echo "== with v0.1.0"; blood run

echo "== with v0.2.0"
sed -i 's/v0.1.0/v0.2.0/' package.blood
blood pkg lock > lock.log
blood check 2>&1 | grep -oE '`roundel.money` needs .*granted' |
  fold -s -w 58
