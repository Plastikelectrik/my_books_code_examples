import time

def cleanup_old_sandbox_files(max_age_days=90):
    cutoff = time.time() - (max_age_days * 86400)
    removed = []
    for root, dirs, files in os.walk(SANDBOX_ROOT):
        for name in files:
            path = os.path.join(root, name)
            if os.path.getmtime(path) < cutoff:
                os.remove(path)
                removed.append(path)
    return removed
