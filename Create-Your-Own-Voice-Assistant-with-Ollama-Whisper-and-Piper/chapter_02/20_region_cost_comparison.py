# region_cost_comparison.py
plans = [
    {"provider": "DigitalOcean", "region": "nyc1", "ram_gb": 8, "monthly": 48},
    {"provider": "DigitalOcean", "region": "sgp1", "ram_gb": 8, "monthly": 48},
    {"provider": "Hetzner", "region": "fsn1", "ram_gb": 8, "monthly": 24},
    {"provider": "Vultr", "region": "ewr", "ram_gb": 8, "monthly": 48},
]

for p in sorted(plans, key=lambda x: x["monthly"]):
    print(f"{p['provider']:<14} {p['region']:<8} ${p['monthly']}/mo for {p['ram_gb']}GB")
