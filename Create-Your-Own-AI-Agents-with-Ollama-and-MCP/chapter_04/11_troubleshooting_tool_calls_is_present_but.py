# Some models return arguments as a JSON string rather than a
# parsed object. Parse defensively:
import json
args = call['function']['arguments']
if isinstance(args, str):
    args = json.loads(args)
