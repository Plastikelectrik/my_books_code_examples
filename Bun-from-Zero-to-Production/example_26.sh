rm -rf demo && mkdir demo && cd demo
echo '{"name":"demo","type":"module"}' > package.json
bun add is-odd@3.0.1 --silent
echo "Packages installed:"
ls node_modules
bun why is-number
