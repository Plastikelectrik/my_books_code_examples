// Book: Port Anything to Rust — Example 150
fn js_round(x: f64) -> f64 {
    let r = x.round();
    // Halves go toward +infinity in JavaScript.
    if (x - x.trunc()).abs() == 0.5 {
        (x + 0.5).floor()
    } else {
        r
    }
}

fn main() {
    for x in [2.5f64, -2.5, 0.49999999999999994, -0.4] {
        print!("{} ", js_round(x));
    }
    println!();
}
