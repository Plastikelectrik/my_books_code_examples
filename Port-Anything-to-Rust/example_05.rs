// Book: Port Anything to Rust — Example 05
fn total(prices: &[i64]) -> i64 {
    prices.iter().sum()
}

fn add_shipping(prices: &mut Vec<i64>) {
    prices.push(499);
}

fn main() {
    let mut cart = vec![1999, 2500];
    add_shipping(&mut cart);
    println!("{} cents", total(&cart));
}
