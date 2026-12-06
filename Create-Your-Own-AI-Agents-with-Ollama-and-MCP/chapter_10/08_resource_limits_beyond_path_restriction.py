MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

def write_file_limited(path, content):
    if len(content.encode()) > MAX_FILE_SIZE:
        return f"Error: content exceeds {MAX_FILE_SIZE} byte limit"
    return write_file(path, content)
