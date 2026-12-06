echo "Hello, this is your private voice assistant speaking." | \
  ./piper/piper --model voices/en_US-lessac-medium.onnx \
  --output_file test_output.wav
