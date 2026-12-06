DESTRUCTIVE_EXTENSIONS_REQUIRE_CONFIRM = True

def write_file_with_confirmation(path, content, confirmed=False):
    safe_path = resolve_safe_path(path)
    if os.path.exists(safe_path) and not confirmed:
        return (f"File {path} already exists. To overwrite it, "
                f"call this tool again with confirmed=true.")
    os.makedirs(os.path.dirname(safe_path), exist_ok=True)
    with open(safe_path, "w") as f:
        f.write(content)
    return f"Wrote {len(content)} characters to {path}"
