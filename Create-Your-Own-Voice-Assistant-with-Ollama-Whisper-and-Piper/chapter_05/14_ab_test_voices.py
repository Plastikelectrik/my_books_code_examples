# ab_test_voices.py
import subprocess, os

TEST_SENTENCES = [
    "Good morning! What can I help you with today?",
    "I found three results for your search.",
    "Sorry, I didn't quite catch that. Could you repeat it?",
]

def generate_ab_samples(voices, output_dir="ab_test"):
    os.makedirs(output_dir, exist_ok=True)
    for voice in voices:
        for i, sentence in enumerate(TEST_SENTENCES):
            output_path = f"{output_dir}/{voice}_{i}.wav"
            subprocess.run(
                ["./piper/piper", "--model", f"voices/{voice}.onnx", "--output_file", output_path],
                input=sentence, capture_output=True, text=True,
            )
    print(f"Generated {len(voices) * len(TEST_SENTENCES)} samples in {output_dir}/")

generate_ab_samples(["en_US-lessac-medium", "en_US-amy-medium"])
