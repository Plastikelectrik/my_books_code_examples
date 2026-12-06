# At application startup, after loading whisper_model:
import numpy as np
silence = np.zeros(16000, dtype=np.float32)  # 1 second of silence
list(whisper_model.transcribe(silence)[0])  # discard the result, just warm up
