set -e
export BLOOD_PKG_ALLOW_LOCAL=1   # only for this test
here=$(cd "$(dirname "$0")" && pwd)
place=$(mktemp -d)
cp -r "$here/friendly" "$place/friendly"
cd "$place/friendly"
git init -q .
git add .
git -c user.name=x -c user.email=x@x.org commit -qm "Nice dates"
git tag v0.1.0

cd "$place"
blood new diary > new.log
cd diary
blood pkg add "file://$place/friendly" --tag=v0.1.0 \
  --name=friendly | grep added
cat > main.blood <<'END'
namespace diary

pub fn main() needs { std.sys.Fs, std.sys.Stdio }
    fails { std.sys.IoError }
{
    std.sys.Stdio.write_out("${friendly.ago(3)}\n")?
}
END
blood check 2>&1 | sed 's/pkgs\/[0-9a-f]*/pkgs\/.../'
exit "${PIPESTATUS[0]}"
