def audit_log(action, detail):
    with open("sandbox_audit.log", "a") as f:
        f.write(f"{time.time()} {action}: {detail}\n")

# Call from every sandbox-touching tool:
audit_log("read_file", path)
audit_log("write_file", path)
audit_log("run_command", command_str)
