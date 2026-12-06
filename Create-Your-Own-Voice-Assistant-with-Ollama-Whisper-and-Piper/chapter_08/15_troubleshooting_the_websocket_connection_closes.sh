# Check the server logs for the actual error:
journalctl -u your-service -n 30 --no-pager 2>/dev/null || echo "check terminal output directly during development"
