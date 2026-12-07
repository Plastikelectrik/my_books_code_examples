// Book: Port Anything to Rust — Example 125
pub fn initials(name: String) -> Result<String, String> {
    let mut out = String::new();
    for word in name.split_whitespace() {
        if let Some(c) = word.chars().next() {
            out.extend(c.to_uppercase());
        }
    }
    Ok(out)
}

fn main() {
    for n in ["ada lovelace", "émile zola", "ß", ""] {
        println!("{:?}", initials(n.to_string()));
    }
}
