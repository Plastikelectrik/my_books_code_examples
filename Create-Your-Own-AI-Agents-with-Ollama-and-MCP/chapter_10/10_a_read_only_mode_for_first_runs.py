DRY_RUN = os.environ.get("AGENT_DRY_RUN", "false").lower() == "true"

def write_file_guarded(path, content):
    if DRY_RUN:
        return f"[DRY RUN] Would write {len(content)} chars to {path}"
    return write_file(path, content)
