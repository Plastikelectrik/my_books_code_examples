segments, info = whisper_model.transcribe("test.wav", word_timestamps=True)
for segment in segments:
    for word in segment.words:
        print(f"{word.word} [{word.start:.2f}s - {word.end:.2f}s]")
