// Book: Port Anything to Rust — Example 12
fn main() {
    let rate = 21;
    let with_tax = |cents: i64| cents * (100 + rate) / 100;
    let prices = [1000, 2500, 99];
    let taxed: Vec<i64> =
        prices.iter().map(|&p| with_tax(p)).collect();
    println!("{taxed:?}");
}
