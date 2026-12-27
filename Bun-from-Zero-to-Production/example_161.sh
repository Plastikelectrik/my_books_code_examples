rm -rf sample && mkdir sample
printf 'one\ntwo\nthree' > sample/a.ts
printf 'one\ntwo' > sample/b.ts

bun compile ./lines.ts --outfile lines > /dev/null
./lines sample
./lines sample --ext md
