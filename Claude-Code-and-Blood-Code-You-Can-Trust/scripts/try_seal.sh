set -u
box=$(mktemp -d)
mkdir -p "$box/scripts" "$box/ch09" "$box/specs"
cp scripts/seal.sh "$box/scripts/"
cp ch09/pay_agreed_tests.blood "$box/ch09/"
cp specs/cancel.md "$box/specs/"
cd "$box"
bash scripts/seal.sh make
bash scripts/seal.sh check

echo "--- one zero less, so that it passes"
sed -i 's/52_000/48_000/' ch09/pay_agreed_tests.blood
bash scripts/seal.sh check | cut -c1-34
