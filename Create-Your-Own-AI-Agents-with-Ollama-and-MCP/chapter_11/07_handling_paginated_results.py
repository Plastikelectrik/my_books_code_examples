def fetch_all_pages(base_url, params, max_pages=3):
    results = []
    for page in range(1, max_pages + 1):
        r = requests.get(base_url, params={**params, "page": page}, timeout=10).json()
        items = r.get("items", [])
        if not items:
            break
        results.extend(items)
    return results
