// Book: Port Anything to Rust — Example 56
fn py_floordiv(a: i64, b: i64) -> i64 {
    let q = a / b;
    let inexact = a % b != 0;
    if inexact && ((a < 0) != (b < 0)) { q - 1 } else { q }
}

fn py_mod(a: i64, b: i64) -> i64 {
    a - b * py_floordiv(a, b)
}

fn js_round(x: f64) -> f64 {
    // Math.round: halves go toward +infinity.
    (x + 0.5).floor()
}

fn main() {
    println!("{} {}", py_floordiv(-7, 2), py_mod(-7, 2));
    println!("{} {}", py_floordiv(7, -2), py_mod(7, -2));
    println!("{} {}", js_round(2.5), js_round(-2.5));
    println!("{}", 2.5f64.round_ties_even());
}
