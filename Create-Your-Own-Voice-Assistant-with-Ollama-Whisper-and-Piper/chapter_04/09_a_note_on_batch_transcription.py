import os

def transcribe_directory(directory):
    results = {}
    for filename in os.listdir(directory):
        if filename.endswith(".wav"):
            path = os.path.join(directory, filename)
            results[filename] = transcribe(path)
    return results
