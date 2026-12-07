// Book: Port Anything to Rust — Example 85
fn java_hash(s: &str) -> i32 {
    s.encode_utf16().fold(0i32, |h, u| {
        h.wrapping_mul(31).wrapping_add(u as i32)
    })
}

fn bucket(s: &str, n: i32) -> i32 {
    // Math.abs(MIN_VALUE) stays negative in Java.
    java_hash(s).wrapping_abs() % n
}

fn main() {
    for w in ["shelf", "polygenelubricants", "😀"] {
        println!("{w} {} {}", java_hash(w), bucket(w, 16));
    }
}
