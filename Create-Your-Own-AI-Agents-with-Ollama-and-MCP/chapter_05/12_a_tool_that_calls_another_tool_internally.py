def get_time_difference(city_a: str, city_b: str) -> str:
    time_a = get_time_for_city(city_a)  # internal helper, not exposed as its own tool
    time_b = get_time_for_city(city_b)
    return f"{city_a}: {time_a}, {city_b}: {time_b}"

time_diff_tool = {
    "type": "function",
    "function": {
        "name": "get_time_difference",
        "description": "Compare the current time between two cities.",
        "parameters": {
            "type": "object",
            "properties": {"city_a": {"type": "string"}, "city_b": {"type": "string"}},
            "required": ["city_a", "city_b"],
        },
    },
}
