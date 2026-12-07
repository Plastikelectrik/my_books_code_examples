// Book: Port Anything to Rust — Example 07
fn parse_cents(raw: &str) -> Result<i64, String> {
    let n: i64 = raw
        .trim()
        .parse()
        .map_err(|_| format!("ValueError: bad: {raw}"))?;
    if n < 0 {
        return Err("ValueError: negative".into());
    }
    Ok(n)
}

fn main() {
    println!("{:?}", parse_cents(" 250 "));
    println!("{:?}", parse_cents("-1"));
}
