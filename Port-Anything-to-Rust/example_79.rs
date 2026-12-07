// Book: Port Anything to Rust — Example 79
use crate::js;

fn is_js_space(c: char) -> bool {
    matches!(c, '\u{9}'..='\u{d}' | ' ' | '\u{a0}'
        | '\u{1680}' | '\u{2000}'..='\u{200a}'
        | '\u{2028}' | '\u{2029}' | '\u{202f}'
        | '\u{205f}' | '\u{3000}' | '\u{feff}')
}

fn unit_factor(u: &str) -> Option<f64> {
    // ASCII-only case folding, like /i without u.
    match u.to_ascii_lowercase().as_str() {
        "ms" => Some(1.0),
        "s" => Some(1000.0),
        "m" => Some(60_000.0),
        "h" => Some(3_600_000.0),
        _ => None,
    }
}

pub fn parse_duration(text: String) -> Result<f64, String> {
    let bad =
        || format!("RangeError: bad duration: {text}");
    let t = text.trim_matches(is_js_space);
    let split = t
        .find(|c: char| c.is_ascii_alphabetic())
        .ok_or_else(bad)?;
    let (num, unit) = t.split_at(split);
    let num = num.trim_end_matches(is_js_space);
    if !is_number(num) {
        return Err(bad());
    }
    let n: f64 = num.parse().map_err(|_| bad())?;
    let f = unit_factor(unit).ok_or_else(bad)?;
    Ok(js::math_round(n * f))
}

fn is_number(s: &str) -> bool {
    let s = s.strip_prefix('-').unwrap_or(s);
    let mut parts = s.splitn(2, '.');
    let int = parts.next().unwrap_or("");
    let ok = |p: &str| {
        !p.is_empty()
            && p.bytes().all(|b| b.is_ascii_digit())
    };
    ok(int) && parts.next().is_none_or(ok)
}
