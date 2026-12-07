// Book: Port Anything to Rust — Example 13
trait Shipping {
    fn cost(&self, grams: u32) -> u32;
}

struct Flat(u32);
struct PerKilo {
    base: u32,
    per_kg: u32,
}

impl Shipping for Flat {
    fn cost(&self, _grams: u32) -> u32 {
        self.0
    }
}

impl Shipping for PerKilo {
    fn cost(&self, grams: u32) -> u32 {
        self.base + self.per_kg * grams.div_ceil(1000)
    }
}

fn main() {
    let options: Vec<Box<dyn Shipping>> = vec![
        Box::new(Flat(499)),
        Box::new(PerKilo { base: 200, per_kg: 150 }),
    ];
    for o in &options {
        println!("{}", o.cost(2300));
    }
}
