sudo grep sudo /var/log/auth.log | tail -30
# Or, on systems using journald exclusively:
journalctl _COMM=sudo --since today
