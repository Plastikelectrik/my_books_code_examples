// Book: Port Anything to Rust — Example 14
mod pricing {
    fn basis_points(rate: i64) -> i64 {
        10_000 + rate
    }

    pub fn gross(cents: i64, rate: i64) -> i64 {
        cents * basis_points(rate) / 10_000
    }
}

fn main() {
    println!("{}", pricing::gross(2000, 2100));
}
