// Book: Port Anything to Rust — Example 146
fn py_div(a: i64, b: i64) -> i64 {
    let (q, r) = (a / b, a % b);
    if r != 0 && ((r < 0) != (b < 0)) { q - 1 } else { q }
}

fn py_mod(a: i64, b: i64) -> i64 {
    let r = a % b;
    if r != 0 && ((r < 0) != (b < 0)) { r + b } else { r }
}

fn main() {
    for (a, b) in [(-7, 2), (7, -2), (-7, -2), (7, 2)] {
        let (q, r) = (py_div(a, b), py_mod(a, b));
        println!("{a} {b}: {q} {r}");
    }
}
