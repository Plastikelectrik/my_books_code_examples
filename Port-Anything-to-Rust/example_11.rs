// Book: Port Anything to Rust — Example 11
pub fn page_count(total: i64, per: i64) -> i64 {
    -(-total).div_euclid(per)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rounds_up() {
        assert_eq!(page_count(23, 10), 3);
        assert_eq!(page_count(20, 10), 2);
        assert_eq!(page_count(0, 10), 0);
    }
}
