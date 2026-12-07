// Book: Port Anything to Rust — Example 156
#[derive(Debug)]
enum IsbnError {
    Length(usize),
    Check,
}

use std::fmt;

impl fmt::Display for IsbnError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            IsbnError::Length(n) => {
                write!(f, "ValueError: length {n}")
            }
            IsbnError::Check => {
                write!(f, "ValueError: bad check digit")
            }
        }
    }
}

fn validate(s: &str) -> Result<(), IsbnError> {
    let n = s.chars().count();
    if n != 10 && n != 13 {
        return Err(IsbnError::Length(n));
    }
    Err(IsbnError::Check)
}

pub fn check(s: String) -> Result<bool, String> {
    validate(&s).map_err(|e| e.to_string())?;
    Ok(true)
}

fn main() {
    println!("{:?}", check("123".into()));
    println!("{:?}", check("1234567890".into()));
}
