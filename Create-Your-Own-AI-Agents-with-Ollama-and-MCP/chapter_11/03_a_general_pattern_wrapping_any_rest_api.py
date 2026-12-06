def make_api_tool(name, description, base_url, param_schema):
    """Factory for a simple GET-based API tool."""
    def tool_fn(**kwargs):
        try:
            r = requests.get(base_url, params=kwargs, timeout=10)
            r.raise_for_status()
            return r.text[:2000]
        except requests.exceptions.RequestException as e:
            return f"Error calling {name}: {e}"

    tool_def = {
        "type": "function",
        "function": {"name": name, "description": description, "parameters": param_schema},
    }
    return tool_fn, tool_def

# Example: wrapping a public exchange-rate API
exchange_fn, exchange_def = make_api_tool(
    "exchange_rate",
    "Get the current exchange rate between two currencies.",
    "https://api.exchangerate-example.com/latest",
    {
        "type": "object",
        "properties": {"base": {"type": "string"}, "target": {"type": "string"}},
        "required": ["base", "target"],
    },
)
TOOLS["exchange_rate"] = exchange_fn
TOOL_DEFS.append(exchange_def)
