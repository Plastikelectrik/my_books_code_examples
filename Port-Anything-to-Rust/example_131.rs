// Book: Port Anything to Rust — Example 131
use unicode_general_category::{
    get_general_category, GeneralCategory,
};

const BAD_CHECK: &str = "ValueError: bad check digit";

/// Python's str.isdecimal() for one character.
fn is_decimal(c: char) -> bool {
    get_general_category(c)
        == GeneralCategory::DecimalNumber
}

/// Python's int(c) for a decimal digit: decimal digits
/// come in runs of ten that start at zero.
fn decimal_value(c: char) -> u32 {
    let mut zero = c as u32;
    while let Some(p) =
        char::from_u32(zero.wrapping_sub(1))
    {
        if !is_decimal(p) {
            break;
        }
        zero -= 1;
    }
    (c as u32 - zero) % 10
}

fn values(cs: &[char]) -> Vec<u32> {
    cs.iter().map(|&c| decimal_value(c)).collect()
}

fn all_decimal(cs: &[char]) -> bool {
    !cs.is_empty() && cs.iter().all(|&c| is_decimal(c))
}

pub fn split_isbn(
    raw: String,
) -> Result<Vec<String>, String> {
    let s: Vec<char> = raw
        .replace(['-', ' '], "")
        .to_uppercase()
        .chars()
        .collect();
    let part = |a: usize, b: usize| -> String {
        s[a..b].iter().collect()
    };
    if s.len() == 13 && all_decimal(&s) {
        let d = values(&s);
        let total: u32 = d[..12]
            .iter()
            .enumerate()
            .map(|(i, &v)| v * (1 + 2 * (i as u32 % 2)))
            .sum();
        if (10 - total % 10) % 10 != d[12] {
            return Err(BAD_CHECK.into());
        }
        let parts = [part(0, 3), part(3, 12), part(12, 13)];
        return Ok(parts.to_vec());
    }
    let last = s.get(9).copied().unwrap_or(' ');
    if s.len() == 10
        && all_decimal(&s[..9])
        && (is_decimal(last) || last == 'X')
    {
        let mut v = values(&s[..9]);
        let check = match last {
            'X' => 10,
            c => decimal_value(c),
        };
        v.push(check);
        let sum: u32 = v
            .iter()
            .enumerate()
            .map(|(i, &x)| x * (10 - i as u32))
            .sum();
        if !sum.is_multiple_of(11) {
            return Err(BAD_CHECK.into());
        }
        let parts = [part(0, 0), part(0, 9), part(9, 10)];
        return Ok(parts.to_vec());
    }
    Err("ValueError: not an ISBN".into())
}
