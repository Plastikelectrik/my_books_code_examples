rm -rf dist
bun build --target=bun --production --outdir=dist \
  ./server.ts | sed -E 's/in [0-9]+ms//'
ls dist | sed -E 's/-[a-z0-9]{8}\./-HASH./'
