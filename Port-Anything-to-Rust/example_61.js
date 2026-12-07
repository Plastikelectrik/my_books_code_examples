// Book: Port Anything to Rust — Example 61
const seed = Number(process.env.RUST_ANYTHING_SEED)
const count = Number(process.env.RUST_ANYTHING_CASES)
const day = 864e5
for (let i = 0; i < count; i++) {
  const n = (seed * 7919 + i * 104729) % 10000
  const d = new Date(Date.UTC(2000, 0, 1) + n * day)
  const line = { fn: 'parseDate', args: [d.toUTCString()] }
  console.log(JSON.stringify(line))
}
