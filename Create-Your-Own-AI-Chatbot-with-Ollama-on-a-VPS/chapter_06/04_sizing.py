# sizing.py
def estimate_ram_gb(params_billions, quant_bits=4, context_tokens=4096, overhead_gb=2.0):
    bits_factor = {4: 0.5, 8: 1.0, 16: 2.0}.get(quant_bits, 0.5)
    model_gb = params_billions * bits_factor * 1.3
    context_gb = (context_tokens / 4096) * 1.0
    total = model_gb + context_gb + overhead_gb
    return round(total, 1)

for params in [3, 7, 13, 34, 70]:
    print(f"{params}B Q4: ~{estimate_ram_gb(params)} GB")
