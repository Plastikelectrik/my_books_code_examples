def snapshot_resources():
    import subprocess
    mem = subprocess.run(["free", "-m"], capture_output=True, text=True).stdout
    return mem

# Call at job start and job end, log both snapshots alongside the trace
