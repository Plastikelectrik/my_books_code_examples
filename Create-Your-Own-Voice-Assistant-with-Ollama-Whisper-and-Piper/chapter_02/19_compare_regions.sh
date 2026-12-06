#!/bin/bash
# compare_regions.sh — run from your own laptop, not the VPS
REGIONS=("nyc1.example-provider.com" "lon1.example-provider.com" "sgp1.example-provider.com")
for region in "${REGIONS[@]}"; do
  echo "=== $region ==="
  ping -c 5 "$region" | tail -1
done
