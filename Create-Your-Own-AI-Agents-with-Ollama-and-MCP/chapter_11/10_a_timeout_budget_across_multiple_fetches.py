import time

def fetch_with_budget(urls, total_budget_seconds=30):
    start = time.time()
    results = []
    for url in urls:
        if time.time() - start > total_budget_seconds:
            results.append("(remaining fetches skipped: time budget exceeded)")
            break
        results.append(fetch_page(url))
    return results
