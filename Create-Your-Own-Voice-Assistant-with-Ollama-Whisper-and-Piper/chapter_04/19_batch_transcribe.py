# batch_transcribe.py
import os, csv
from stt import transcribe

def batch_transcribe_to_csv(input_dir, output_csv="transcripts.csv"):
    with open(output_csv, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["filename", "transcript"])
        for filename in sorted(os.listdir(input_dir)):
            if filename.endswith((".wav", ".mp3", ".m4a")):
                path = os.path.join(input_dir, filename)
                text = transcribe(path)
                writer.writerow([filename, text])
                print(f"{filename}: {text[:60]}")

if __name__ == "__main__":
    import sys
    batch_transcribe_to_csv(sys.argv[1] if len(sys.argv) > 1 else "recordings")
