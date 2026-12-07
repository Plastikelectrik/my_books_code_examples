// Book: Port Anything to Rust — Example 124
fn floor_div(a: i64, b: i64) -> i64 {
    let q = a / b;
    let r = a % b;
    if r != 0 && ((r < 0) != (b < 0)) {
        q - 1
    } else {
        q
    }
}

fn main() {
    for (a, b) in [(7, 2), (-7, 2), (7, -2), (-7, -2)] {
        println!("{a} // {b} = {}", floor_div(a, b));
    }
}
