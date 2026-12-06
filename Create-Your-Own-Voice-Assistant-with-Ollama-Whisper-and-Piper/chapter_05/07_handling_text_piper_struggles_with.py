import re

def normalize_for_speech(text):
    text = re.sub(r"\$(\d+)", r"\1 dollars", text)
    text = re.sub(r"(\d+)%", r"\1 percent", text)
    text = text.replace("&", " and ")
    text = text.replace("e.g.", "for example")
    text = text.replace("i.e.", "that is")
    return text

def synthesize_clean(text, output_path="reply.wav"):
    return synthesize(normalize_for_speech(text), output_path)
