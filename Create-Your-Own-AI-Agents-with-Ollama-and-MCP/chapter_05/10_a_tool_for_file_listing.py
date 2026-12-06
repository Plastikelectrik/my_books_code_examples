import os

def list_files(directory="."):
    try:
        entries = os.listdir(directory)
        return ", ".join(entries) if entries else "(empty directory)"
    except FileNotFoundError:
        return f"Error: directory not found: {directory}"
    except PermissionError:
        return f"Error: permission denied: {directory}"
