// Book: Port Anything to Rust — Example 83
use crate::port::pinned;

pub fn receipt_id(
    prefix: String,
) -> Result<String, String> {
    let secs = pinned::now_secs() as i64;
    let n = pinned::randbelow(10_000);
    Ok(format!("{prefix}-{secs}-{n:04}"))
}
