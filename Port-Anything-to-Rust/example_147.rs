// Book: Port Anything to Rust — Example 147
fn main() {
    for x in [0.5f64, 1.5, 2.5, -0.5, -2.5, 2.675] {
        print!("{} ", x.round_ties_even());
    }
    println!();
}
