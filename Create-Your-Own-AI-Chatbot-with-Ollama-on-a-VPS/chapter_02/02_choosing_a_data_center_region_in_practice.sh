# A quick way to compare latency to several regions before committing:
for ip in REGION1_TEST_IP REGION2_TEST_IP REGION3_TEST_IP; do
  echo "$ip:"; ping -c 3 $ip | tail -1
done
# Most providers publish per-region test IPs/URLs for exactly this purpose.
