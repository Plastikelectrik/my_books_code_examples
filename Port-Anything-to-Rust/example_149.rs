// Book: Port Anything to Rust — Example 149
fn is_js_space(c: char) -> bool {
    matches!(c, '\u{9}'..='\u{d}' | ' ' | '\u{a0}'
        | '\u{1680}' | '\u{2000}'..='\u{200a}'
        | '\u{2028}' | '\u{2029}' | '\u{202f}'
        | '\u{205f}' | '\u{3000}' | '\u{feff}')
}

fn main() {
    let s = "\u{feff} hi\u{85}";
    let js = s.trim_matches(is_js_space);
    println!("{:?} {:?}", js, s.trim());
}
