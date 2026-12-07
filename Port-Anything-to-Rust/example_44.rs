// Book: Port Anything to Rust — Example 44
pub fn normalize_prices(
    prices: &mut Vec<f64>,
    stdout: &mut String,
) -> Result<usize, String> {
    let mut changed = 0;
    for p in prices.iter_mut() {
        if *p < 0.0 {
            *p = 0.0;
            changed += 1;
        }
    }
    stdout.push_str(&format!("fixed {changed}\n"));
    Ok(changed)
}
