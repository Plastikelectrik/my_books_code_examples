# tracking.py
import logging
import os

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

logger = logging.getLogger(__name__)
BASE = os.environ.get("CARRIER_API", "https://api.carrier.example/v1")

def make_session() -> requests.Session:
    retry = Retry(total=3, backoff_factor=1,
                  status_forcelist=[429, 500, 502, 503, 504],
                  allowed_methods=["GET"])
    s = requests.Session()
    s.mount("https://", HTTPAdapter(max_retries=retry))
    s.headers.update({
        "Accept": "application/json",
        "Authorization": f"Bearer {os.environ['CARRIER_API_TOKEN']}",
    })
    return s

def describe(data: dict) -> str:
    events = data.get("events") or []
    where = events[-1]["place"] if events else "our depot"
    status = data.get("status", "unknown").replace("_", " ")
    eta = data.get("eta") or "to be confirmed"
    return (f"Your parcel {data['id']} is {status}, last seen "
            f"at {where}. Expected delivery: {eta}.")

def track(session: requests.Session, shipment_id: str) -> str:
    try:
        r = session.get(f"{BASE}/shipments/{shipment_id}",
                        timeout=10)
    except requests.RequestException:
        logger.exception("Carrier API unreachable")
        return "Tracking is temporarily unavailable."
    if r.status_code == 404:
        return f"No shipment found with reference {shipment_id}."
    r.raise_for_status()
    return describe(r.json())
