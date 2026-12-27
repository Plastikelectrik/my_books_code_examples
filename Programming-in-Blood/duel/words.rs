use std::collections::HashMap;

fn main() {
    let path = std::env::args().nth(1).unwrap();
    let data = std::fs::read(path).unwrap();
    let mut seen: HashMap<Vec<u8>, u64> = HashMap::new();
    let mut at = 0;
    while at < data.len() {
        while at < data.len() && data[at] <= b' ' { at += 1; }
        let start = at;
        while at < data.len() && data[at] > b' ' { at += 1; }
        if start == at { break; }
        let word = &data[start..at];
        match seen.get_mut(word) {
            Some(n) => *n += 1,
            None => { seen.insert(word.to_vec(), 1); }
        }
    }
    let best = seen.values().max().unwrap();
    let total: u64 = seen.values().sum();
    println!("{} {} {}", seen.len(), total, best);
}
