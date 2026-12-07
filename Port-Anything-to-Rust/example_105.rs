// Book: Port Anything to Rust — Example 105
use crate::original;

pub fn upper(
    args: &[String],
    input: &str,
) -> Option<i32> {
    if args.iter().any(|a| a.starts_with("--")) {
        // Flags not ported yet: hand back this case.
        return original::run_with_stdin(args, input);
    }
    let text = match args.first() {
        Some(t) => t.clone(),
        None => input.to_string(),
    };
    match textkit_rs::port::upper(text) {
        Ok(out) => {
            print!("{out}");
            Some(0)
        }
        Err(e) => {
            eprintln!("error: {e}");
            Some(1)
        }
    }
}
