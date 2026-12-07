// Book: Port Anything to Rust — Example 154
fn lower_per_char(s: &str) -> String {
    s.chars().flat_map(char::to_lowercase).collect()
}

fn main() {
    println!("{}", "ΣΑΣ".to_lowercase());
    println!("{}", lower_per_char("ΣΑΣ"));
}
