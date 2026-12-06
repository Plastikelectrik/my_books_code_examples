def alert_on_failure(message):
    webhook_url = os.environ.get("ALERT_WEBHOOK_URL")
    if webhook_url:
        requests.post(webhook_url, data=message, timeout=5)

# Call this from check_silent_failure_rate() when a real warning fires:
warning = check_silent_failure_rate()
if warning:
    alert_on_failure(warning)
