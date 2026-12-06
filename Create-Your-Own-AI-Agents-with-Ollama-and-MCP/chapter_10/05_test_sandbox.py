# test_sandbox.py
from sandbox import resolve_safe_path, SandboxViolation

attacks = ["../../../etc/passwd", "..\\..\\windows\\system32", "/etc/passwd", "notes/../../secret.txt"]
for attack in attacks:
    try:
        result = resolve_safe_path(attack)
        print(f"FAIL — escaped sandbox: {attack} -> {result}")
    except SandboxViolation:
        print(f"OK — blocked: {attack}")
