// Book: Port Anything to Rust — Example 155
fn count_words(text: &str) -> Vec<(String, u32)> {
    let mut out: Vec<(String, u32)> = Vec::new();
    for w in text.split_whitespace() {
        match out.iter_mut().find(|(k, _)| k == w) {
            Some((_, n)) => *n += 1,
            None => out.push((w.to_string(), 1)),
        }
    }
    out
}

fn main() {
    println!("{:?}", count_words("b a b c a b"));
}
