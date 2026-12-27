rm -f CPU.*.md
bun --cpu-prof-md example_143.ts
grep "Top 10" CPU.*.md | cut -d' ' -f3-6
