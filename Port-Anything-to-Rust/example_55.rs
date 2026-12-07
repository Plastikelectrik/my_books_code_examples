// Book: Port Anything to Rust — Example 55
fn py_prefix(s: &str, n: i64) -> String {
    let chars: Vec<char> = s.chars().collect();
    let len = chars.len() as i64;
    let end = if n < 0 {
        (len + n).max(0)
    } else {
        n.min(len)
    };
    chars[..end as usize].iter().collect()
}

fn main() {
    println!("{}", py_prefix("Ñandú feliz", 5));
    println!("{}", py_prefix("Ñandú feliz", -6));
    println!("{}", py_prefix("🚀🚀🚀", 2));
}
