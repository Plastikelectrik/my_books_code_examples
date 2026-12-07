// Book: Port Anything to Rust — Example 32
pub fn price_with_tax(
    cents: i64,
    rate_bp: i64,
) -> Result<i64, String> {
    if cents < 0 {
        return Err(
            "ValueError: price must not be negative".into(),
        );
    }
    let gross = cents as f64 * (10_000 + rate_bp) as f64;
    Ok((gross / 10_000.0).round() as i64)
}
