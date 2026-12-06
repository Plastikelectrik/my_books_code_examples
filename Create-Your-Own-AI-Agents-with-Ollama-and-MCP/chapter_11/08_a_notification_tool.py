def send_notification(message: str) -> str:
    webhook = os.environ.get("NOTIFY_WEBHOOK_URL")
    if not webhook:
        return "Error: no notification webhook configured"
    requests.post(webhook, data=message, timeout=5)
    return "Notification sent"
