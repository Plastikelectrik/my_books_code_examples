# eval_rag.py
TEST_CASES = [
    {"question": "What is the WiFi password?", "expected_source": "home-notes.txt"},
    {"question": "When is the rent due?", "expected_source": "lease.txt"},
]

from rag import search

correct = 0
for case in TEST_CASES:
    results = search(case["question"], top_k=1)
    if results and results[0][1] == case["expected_source"]:
        correct += 1
print(f"Accuracy: {correct}/{len(TEST_CASES)}")
