# A rough CPU benchmark, useful for comparing VPS options:
sudo apt install -y sysbench
sysbench cpu --cpu-max-prime=20000 --threads=4 run
# Higher "events per second" generally correlates with faster
# Whisper transcription — useful for comparing two candidate
# VPS plans before committing to one
