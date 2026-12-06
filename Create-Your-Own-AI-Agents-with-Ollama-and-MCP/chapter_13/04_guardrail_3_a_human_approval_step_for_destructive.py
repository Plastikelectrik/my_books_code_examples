REQUIRES_APPROVAL = {"write_file", "run_command", "forget_fact"}

def execute_tool_call(name, args, tools, auto_approve=False):
    if name in REQUIRES_APPROVAL and not auto_approve:
        print(f"\n[APPROVAL NEEDED] Agent wants to call {name} with: {args}")
        response = input("Allow? (y/n): ")
        if response.strip().lower() != "y":
            return "Action denied by user."
    return tools[name](**args)
