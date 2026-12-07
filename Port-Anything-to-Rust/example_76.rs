// Book: Port Anything to Rust — Example 76
fn js_length(s: &str) -> usize {
    s.encode_utf16().count()
}

fn js_slice(s: &str, start: usize, end: usize) -> String {
    let units: Vec<u16> = s.encode_utf16().collect();
    let end = end.min(units.len());
    let start = start.min(end);
    String::from_utf16_lossy(&units[start..end])
}

fn main() {
    let s = "ok👋!";
    println!("{}", js_length(s));
    println!("{}", js_slice(s, 0, 4));
    println!("{}", js_slice(s, 0, 3));
}
