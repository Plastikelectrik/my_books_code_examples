import requests, os

SEARCH_API_KEY = os.environ.get("SEARCH_API_KEY")

def web_search(query, max_results=5):
    if not SEARCH_API_KEY:
        return "Error: SEARCH_API_KEY not configured"
    response = requests.get(
        "https://api.your-search-provider.com/search",
        params={"q": query, "count": max_results},
        headers={"Authorization": f"Bearer {SEARCH_API_KEY}"},
        timeout=10,
    )
    results = response.json().get("results", [])
    return "\n\n".join(
        f"{r['title']}\n{r['url']}\n{r['snippet']}" for r in results
    )
