mkdir -p project && cd project
cat > try.sh <<'END'
echo hello > inside.txt && echo "inside: written"
echo hello > /tmp/outside-$$.txt 2>/dev/null &&
  echo "outside: written" || echo "outside: refused"
END

echo "== without a sandbox"
bash try.sh
echo "== with a sandbox"
bwrap --ro-bind / / --bind "$PWD" "$PWD" --dev /dev \
  bash try.sh
