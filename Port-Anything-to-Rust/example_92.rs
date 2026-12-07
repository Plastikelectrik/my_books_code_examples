// Book: Port Anything to Rust — Example 92
pub fn sum16(buf: &[u8]) -> u16 {
    let mut s: u16 = 0;
    for (i, &b) in buf.iter().enumerate() {
        let w = (i % 7 + 1) as u16;
        s = s.wrapping_add(u16::from(b).wrapping_mul(w));
    }
    s
}

fn main() {
    println!("{}", sum16(b"Rust Anything"));
    println!("{}", sum16(&[255; 1000]));
}
