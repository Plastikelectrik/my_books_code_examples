// Book: Port Anything to Rust — Example 06
fn greet(name: Option<String>) -> String {
    match name {
        Some(n) => format!("Hello, {n}!"),
        None => "Hello, stranger!".to_string(),
    }
}

fn main() {
    println!("{}", greet(Some("Ada".into())));
    println!("{}", greet(None));
}
