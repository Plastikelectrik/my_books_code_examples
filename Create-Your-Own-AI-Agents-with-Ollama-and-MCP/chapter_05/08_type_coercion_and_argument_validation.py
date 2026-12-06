def coerce_and_validate(args, schema):
    coerced = {}
    for key, spec in schema.get("properties", {}).items():
        if key not in args:
            continue
        value = args[key]
        expected = spec.get("type")
        if expected == "number" and isinstance(value, str):
            value = float(value)
        elif expected == "integer" and isinstance(value, str):
            value = int(value)
        elif expected == "boolean" and isinstance(value, str):
            value = value.lower() == "true"
        coerced[key] = value
    return coerced
