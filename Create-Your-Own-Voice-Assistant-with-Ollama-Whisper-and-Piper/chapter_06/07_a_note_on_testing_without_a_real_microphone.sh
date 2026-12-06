# From your own laptop (macOS example):
ffmpeg -f avfoundation -i ":0" -t 5 -ar 16000 -ac 1 test.wav
# Then upload it to your VPS:
scp test.wav voiceops@YOUR_SERVER_IP:~/voice-assistant/
