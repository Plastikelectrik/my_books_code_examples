// Book: Port Anything to Rust — Example 78
const UNITS: Record<string, number> = {
  ms: 1, s: 1000, m: 60_000, h: 3_600_000,
}

export function parseDuration(text: string): number {
  const m = /^(-?\d+(?:\.\d+)?)\s*(ms|s|m|h)$/i
    .exec(text.trim())
  if (!m) throw new RangeError(`bad duration: ${text}`)
  const unit = UNITS[m[2].toLowerCase()]
  return Math.round(Number(m[1]) * unit)
}
