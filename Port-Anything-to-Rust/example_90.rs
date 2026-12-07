// Book: Port Anything to Rust — Example 90
fn group_thousands(n: i64) -> String {
    let digits = n.to_string();
    let mut out = String::new();
    for (i, ch) in digits.chars().enumerate() {
        if i > 0 && (digits.len() - i) % 3 == 0 {
            out.push(',');
        }
        out.push(ch);
    }
    out
}

pub fn format_cents(
    cents: i64,
    sym: String,
) -> Result<String, String> {
    if cents < 0 {
        let e = "InvalidArgumentException: negative";
        return Err(e.into());
    }
    let (units, rest) = (cents / 100, cents % 100);
    Ok(format!("{sym}{},{rest:02}", group_thousands(units)))
}

fn main() {
    println!("{:?}", format_cents(123456789, "€".into()));
    println!("{:?}", format_cents(5, "$".into()));
    println!("{:?}", format_cents(-1, "€".into()));
}
