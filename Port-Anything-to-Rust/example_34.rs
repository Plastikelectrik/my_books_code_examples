// Book: Port Anything to Rust — Example 34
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
    // Python's round(): halves go to the even number.
    Ok((gross / 10_000.0).round_ties_even() as i64)
}

pub fn page_count(
    total: i64,
    per_page: i64,
) -> Result<i64, String> {
    if per_page <= 0 {
        return Err(
            "ValueError: per_page must be positive".into(),
        );
    }
    // -(-total // per_page): floor division, negated.
    Ok(-(-total).div_euclid(per_page))
}

pub fn invoice_total(
    lines: Vec<Vec<i64>>,
    rate_bp: i64,
) -> Result<i64, String> {
    let mut total = 0;
    for line in &lines {
        let [qty, cents] = line[..] else {
            return Err("ValueError: bad line".into());
        };
        total += price_with_tax(qty * cents, rate_bp)?;
    }
    Ok(total)
}
