// Book: Port Anything to Rust — Example 09
fn main() {
    let titles = vec!["Dune", "Emma", "It", "Ulysses"];
    let long: Vec<String> = titles
        .iter()
        .filter(|t| t.len() > 2)
        .map(|t| t.to_uppercase())
        .collect();
    println!("{long:?}");
}
