def alert_on_guardrail(event_type, details):
    trace_logger.warning(json.dumps({"event": "guardrail_triggered", "type": event_type, "details": details}))
    webhook_url = os.environ.get("ALERT_WEBHOOK_URL")
    if webhook_url:
        requests.post(webhook_url, data=f"Guardrail triggered: {event_type} — {details}", timeout=5)
