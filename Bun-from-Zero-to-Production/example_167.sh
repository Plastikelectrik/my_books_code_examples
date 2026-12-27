echo 'console.log("hello")' > hello.ts
bun build --compile ./hello.ts --outfile full > /dev/null
bun compile ./hello.ts --outfile aot > /dev/null
bun compile --trim ./hello.ts --outfile small > /dev/null

for file in full aot small; do
  echo "$file: $(( $(stat -c %s $file) / 1000000 )) MB"
done
./small
