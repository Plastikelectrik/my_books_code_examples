// Book: Port Anything to Rust — Example 93
use unicode_segmentation::UnicodeSegmentation;

pub fn swift_count(s: String) -> Result<i64, String> {
    Ok(s.graphemes(true).count() as i64)
}
