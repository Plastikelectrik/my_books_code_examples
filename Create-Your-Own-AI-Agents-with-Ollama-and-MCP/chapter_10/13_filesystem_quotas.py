import shutil

MAX_SANDBOX_SIZE_MB = 500

def check_sandbox_quota():
    total, used, free = shutil.disk_usage(SANDBOX_ROOT)
    sandbox_size_mb = sum(
        os.path.getsize(os.path.join(dp, f))
        for dp, dn, fn in os.walk(SANDBOX_ROOT) for f in fn
    ) / (1024 * 1024)
    return sandbox_size_mb < MAX_SANDBOX_SIZE_MB
