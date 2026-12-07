// Book: Port Anything to Rust — Example 148
fn py_max(xs: &[f64]) -> f64 {
    let mut best = xs[0];
    for &x in &xs[1..] {
        if x > best {
            best = x;
        }
    }
    best
}

fn main() {
    println!("{}", py_max(&[f64::NAN, 1.0, 2.0]));
    println!("{}", py_max(&[1.0, f64::NAN, 2.0]));
    println!("{}", f64::NAN.max(1.0).max(2.0));
}
