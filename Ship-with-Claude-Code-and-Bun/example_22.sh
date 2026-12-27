docs=node_modules/bun-types/docs
ls $docs/runtime | grep -E "^(cron|sqlite|shell|check)"
grep -m1 "^description" $docs/runtime/cron.mdx
