def convert_units(value, from_unit, to_unit):
    conversions = {
        ("celsius", "fahrenheit"): lambda c: c * 9/5 + 32,
        ("fahrenheit", "celsius"): lambda f: (f - 32) * 5/9,
        ("miles", "km"): lambda m: m * 1.60934,
        ("km", "miles"): lambda k: k / 1.60934,
    }
    key = (from_unit.lower(), to_unit.lower())
    if key not in conversions:
        return f"I don't know how to convert {from_unit} to {to_unit}."
    result = conversions[key](value)
    return f"{value} {from_unit} is {result:.1f} {to_unit}."

convert_tool = {
    "type": "function",
    "function": {"name": "convert_units", "description": "Convert a value between units",
        "parameters": {"type": "object",
            "properties": {"value": {"type": "number"}, "from_unit": {"type": "string"}, "to_unit": {"type": "string"}},
            "required": ["value", "from_unit", "to_unit"]}},
}
