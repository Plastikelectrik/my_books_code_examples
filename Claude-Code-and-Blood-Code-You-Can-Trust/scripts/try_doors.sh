set -u
export DOORS='ch08.silent*'
box=$(mktemp -d)
cp -r . "$box/app"
cd "$box/app"
bash scripts/doors.sh make
bash scripts/doors.sh check
# Somebody adds a harmless-looking trace of the time
cat >> ch08/silent.blood <<'END'

fn mark() -> u64 needs { std.sys.Clock } {
    std.sys.Clock.now()
}
END
bash scripts/doors.sh check 2>&1
