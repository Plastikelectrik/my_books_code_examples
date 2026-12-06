import difflib

def diff_transcripts(old, new):
    matcher = difflib.SequenceMatcher(None, old.split(), new.split())
    changes = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag != "equal":
            changes.append(f"{tag}: {' '.join(old.split()[i1:i2])!r} -> {' '.join(new.split()[j1:j2])!r}")
    return changes

# Example: diff_transcripts("hello how", "hello how are you")
# -> ["insert: '' -> 'are you'"]
