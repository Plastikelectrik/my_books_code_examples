// Book: Port Anything to Rust — Example 08
#[derive(Debug)]
struct Book {
    title: String,
    cents: i64,
}

enum Shipping {
    Pickup,
    Post { days: u32 },
}

fn describe(b: &Book, s: &Shipping) -> String {
    match s {
        Shipping::Pickup => format!("{}: collect", b.title),
        Shipping::Post { days } => {
            format!("{}: {days} days", b.title)
        }
    }
}

fn main() {
    let b = Book { title: "Dune".into(), cents: 999 };
    println!("{}", describe(&b, &Shipping::Pickup));
    let post = Shipping::Post { days: 3 };
    println!("{}", describe(&b, &post));
    println!("{b:?}");
}
