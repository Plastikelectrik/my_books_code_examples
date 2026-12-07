// Book: Port Anything to Rust — Example 87
fn go_upper(s: &str) -> String {
    // Simple, per-rune mapping, as Go's ToUpper does.
    s.chars()
        .map(|c| {
            let mut u = c.to_uppercase();
            match (u.next(), u.next()) {
                (Some(one), None) => one,
                _ => c,
            }
        })
        .collect()
}

pub fn normalize_sku(s: String) -> Result<String, String> {
    let s = s.trim();
    if s.is_empty() {
        return Err("bad sku".into());
    }
    if s.len() > 12 {
        let n = s.len();
        let msg = format!("too long ({n} bytes)");
        return Err(format!("bad sku: {msg}"));
    }
    Ok(go_upper(s))
}

fn main() {
    for x in [" ab-12 ", "", "ñandú-ñandú", "straße"] {
        println!("{:?}", normalize_sku(x.into()));
    }
}
