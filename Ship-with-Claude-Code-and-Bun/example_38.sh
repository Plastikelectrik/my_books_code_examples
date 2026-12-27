cat > noisy.sh <<'END'
for i in $(seq 1 400); do echo "INFO  step $i completed"; done
echo "ERROR step 401: disk full (/var/data)"
for i in $(seq 402 500); do echo "INFO  step $i skipped"; done
END

echo "complete: $(bash noisy.sh | wc -c) characters"
echo "all that you needed:"
bash noisy.sh | grep -n -A1 ERROR
