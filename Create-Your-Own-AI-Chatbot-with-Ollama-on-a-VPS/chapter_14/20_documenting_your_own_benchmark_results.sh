# Append to a simple CSV each time you benchmark:
echo "$(date -I),$(python3 benchmark.py | grep tok/s)" >> benchmark_history.csv
