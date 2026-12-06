# Rough estimate, following the companion volume's sizing formula:
# base_model_gb + (context_tokens / 4096) * 1.0 + overhead_gb
def estimate_agent_ram(model_params_b, context_tokens=8192, overhead_gb=3.0):
    base = model_params_b * 0.65
    context_cost = (context_tokens / 4096) * 1.0
    return round(base + context_cost + overhead_gb, 1)

print(estimate_agent_ram(7))   # 7B model, 8192 context
print(estimate_agent_ram(13))  # 13B model, 8192 context
