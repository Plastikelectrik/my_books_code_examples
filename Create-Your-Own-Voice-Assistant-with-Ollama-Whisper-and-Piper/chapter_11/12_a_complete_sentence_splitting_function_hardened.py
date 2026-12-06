import re

ABBREVIATIONS = {"mr.", "mrs.", "dr.", "vs.", "etc.", "e.g.", "i.e.", "mt."}

def split_first_sentence_hardened(buffer):
    matches = list(re.finditer(r"[.!?]\s", buffer))
    for match in matches:
        candidate_end = match.end()
        preceding_word = buffer[:match.start()+1].split()[-1].lower() if buffer[:match.start()+1].split() else ""
        if preceding_word in ABBREVIATIONS:
            continue  # not a real sentence boundary, keep looking
        return buffer[:candidate_end].strip(), buffer[candidate_end:]
    return None, buffer
