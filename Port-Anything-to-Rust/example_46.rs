// Book: Port Anything to Rust — Example 46
#[derive(Debug)]
enum PriceError {
    Negative,
    BadRate(i64),
}

impl PriceError {
    fn to_py(&self) -> String {
        match self {
            PriceError::Negative => {
                "ValueError: negative price".into()
            }
            PriceError::BadRate(r) => {
                format!("ValueError: bad rate {r}")
            }
        }
    }
}

fn check(cents: i64, rate: i64) -> Result<(), PriceError> {
    if cents < 0 {
        return Err(PriceError::Negative);
    }
    if !(0..=100_000).contains(&rate) {
        return Err(PriceError::BadRate(rate));
    }
    Ok(())
}

pub fn validate(
    cents: i64,
    rate: i64,
) -> Result<bool, String> {
    check(cents, rate).map_err(|e| e.to_py())?;
    Ok(true)
}
