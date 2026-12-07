// Book: Port Anything to Rust — Example 57
use regex::Regex;
use std::sync::OnceLock;

fn separators() -> &'static Regex {
    static RE: OnceLock<Regex> = OnceLock::new();
    RE.get_or_init(|| Regex::new(r"[^\w]+").unwrap())
}

pub fn slug_title(
    title: String,
    sep: Option<String>,
) -> Result<String, String> {
    let sep = sep.unwrap_or_else(|| "-".into());
    let lower = title.to_lowercase();
    let words: Vec<&str> = separators()
        .split(&lower)
        .filter(|w| !w.is_empty())
        .collect();
    Ok(words.join(&sep))
}
