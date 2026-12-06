import requests

def get_shipment(shipment_id: str) -> dict | None:
    url = f"{BASE}/shipments/{shipment_id}"
    try:
        response = requests.get(url, headers=headers, timeout=10)
        if response.status_code == 404:
            return None                      # not found is normal
        response.raise_for_status()          # other 4xx/5xx
        return response.json()
    except requests.Timeout:
        logger.warning("Timeout fetching %s", shipment_id)
        raise
    except requests.RequestException as err:
        logger.error("API error for %s: %s", shipment_id, err)
        raise
