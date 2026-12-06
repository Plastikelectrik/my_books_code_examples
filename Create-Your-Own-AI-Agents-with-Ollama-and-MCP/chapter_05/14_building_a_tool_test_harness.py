def test_all_tools(tools, sample_args):
    results = {}
    for name, fn in tools.items():
        args = sample_args.get(name, {})
        try:
            results[name] = ("OK", fn(**args))
        except Exception as e:
            results[name] = ("FAIL", str(e))
    return results

sample_args = {"calculator": {"expression": "2+2"}, "get_time": {"timezone": "UTC"}}
for name, (status, result) in test_all_tools(TOOLS, sample_args).items():
    print(f"{name}: {status} — {result}")
