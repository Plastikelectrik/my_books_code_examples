def merge(defaults, loaded):
    result = {}
    for key, default in defaults.items():
        value = loaded.get(key, default)
        if isinstance(default, dict) and isinstance(value, dict):
            value = merge(default, value)
        result[key] = value
    return result


defaults = {"settings": {"volume": 0.6, "shake": True}, "best": None}
old_save = {"settings": {"volume": 0.2}, "best": 52.0, "junk": 1}
print(merge(defaults, old_save))
