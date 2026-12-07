// Book: Port Anything to Rust — Example 96
import { FuzzyScoreBatch } from './rust/fuzzy-rs/index.cjs'

const search = new FuzzyScoreBatch(keys)  // once

export function matches(query) {
  const order = search.rank(query, 0)  // per keystroke
  const out = new Array(order.length)
  for (let i = 0; i < order.length; i++) {
    out[i] = keys[order[i]]
  }
  return out
}
