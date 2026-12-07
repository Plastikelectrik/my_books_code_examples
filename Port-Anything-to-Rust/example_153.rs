// Book: Port Anything to Rust — Example 153
fn third_f32() -> f64 {
    (1.0f32 / 3.0f32) as f64
}

fn main() {
    println!("{}", 1.0f32 / 3.0);
    println!("{}", third_f32());
    println!("{}", 1.0f64 / 3.0);
}
