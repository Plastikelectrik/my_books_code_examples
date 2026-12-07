// Book: Port Anything to Rust — Example 80
import init, { parseDuration } from './pkg/tagline_rs.js'

await init()
const input = document.querySelector('#duration')
input.addEventListener('input', () => {
  try {
    const ms = parseDuration(input.value)
    input.setCustomValidity('')
    console.log(ms)
  } catch (e) {
    input.setCustomValidity(e.message)
  }
})
