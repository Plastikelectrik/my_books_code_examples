def all_shipments(session, status: str):
    page = 1
    while True:
        r = session.get(f"{BASE}/shipments",
                        params={"status": status, "page": page},
                        timeout=10)
        r.raise_for_status()
        body = r.json()
        yield from body["items"]
        if not body.get("has_more"):
            break
        page += 1
