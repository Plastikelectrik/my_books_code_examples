// Book: Port Anything to Rust — Example 03
fn page_count(total: i64, per_page: i64) -> i64 {
    // Ceiling division for positive numbers.
    (total + per_page - 1) / per_page
}

fn main() {
    let items = 23;
    let pages = page_count(items, 10);
    println!("{items} items fit on {pages} pages");
}
