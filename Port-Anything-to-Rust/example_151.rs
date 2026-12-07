// Book: Port Anything to Rust — Example 151
fn utf16_len(s: &str) -> usize {
    s.encode_utf16().count()
}

fn utf16_slice(s: &str, a: usize, b: usize) -> Vec<u16> {
    let n = b.saturating_sub(a);
    s.encode_utf16().skip(a).take(n).collect()
}

fn main() {
    let s = "a😀b";
    println!("{}", utf16_len(s));
    let mid = utf16_slice(s, 1, 2);
    println!("{:x?}", mid);
}
