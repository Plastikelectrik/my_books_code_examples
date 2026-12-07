// Book: Port Anything to Rust — Example 04
fn main() {
    let s = "café 👋";
    let bytes = s.len();
    let chars = s.chars().count();
    let utf16 = s.encode_utf16().count();
    println!("bytes={bytes} chars={chars} utf16={utf16}");
}
