// Book: Port Anything to Rust — Example 152
fn java_int_mul(a: i64, b: i64) -> i64 {
    (a as i32).wrapping_mul(b as i32) as i64
}

fn main() {
    println!("{}", java_int_mul(46341, 46341));
    println!("{}", i32::MAX.wrapping_add(1));
    println!("{}", i32::MIN.wrapping_abs());
}
