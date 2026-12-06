# compare_providers.py — fill in with your own researched figures
providers = [
    {"name": "DigitalOcean", "ram_gb": 8, "vcpu": 4, "monthly_usd": 48},
    {"name": "Hetzner", "ram_gb": 8, "vcpu": 4, "monthly_usd": 24},
    {"name": "Vultr", "ram_gb": 8, "vcpu": 4, "monthly_usd": 48},
]

for p in providers:
    cost_per_gb = p["monthly_usd"] / p["ram_gb"]
    print(f"{p['name']:<15} ${p['monthly_usd']:>4}/mo  ${cost_per_gb:.2f}/GB  {p['vcpu']} vCPU")
