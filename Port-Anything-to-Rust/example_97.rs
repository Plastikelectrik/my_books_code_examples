// Book: Port Anything to Rust — Example 97
pub struct FuzzyScoreIndex {
    lowered: Vec<String>,
    masks: Vec<u64>,
}

impl FuzzyScoreIndex {
    pub fn new(items: Vec<String>) -> Self {
        let lowered: Vec<String> = items
            .iter()
            .map(|s| s.to_lowercase())
            .collect();
        let masks =
            lowered.iter().map(|s| mask(s)).collect();
        Self { lowered, masks }
    }

    pub fn run(
        &self,
        query: String,
    ) -> Result<Vec<f64>, String> {
        let q = query.to_lowercase();
        let qm = mask(&q);
        Ok(self
            .lowered
            .iter()
            .zip(&self.masks)
            .map(|(s, &m)| {
                if m & qm != qm {
                    0.0
                } else {
                    score(s, &q)
                }
            })
            .collect())
    }
}

fn mask(s: &str) -> u64 {
    s.bytes().fold(0, |m, b| m | 1 << (b % 64))
}

fn score(item: &str, q: &str) -> f64 {
    if item.contains(q) { 1.0 } else { 0.5 }
}
