@app.on_event("startup")
def log_startup_config():
    trace_logger.info(f"Agent service starting: model={MODEL}, max_steps={MAX_STEPS}, policy={GUARDRAIL_POLICY}")
