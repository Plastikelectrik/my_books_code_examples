echo "This is a test of a slightly slower speaking rate." | \
  ./piper/piper --model voices/en_US-lessac-medium.onnx \
  --length_scale 1.15 \
  --output_file test_slower.wav
# Values above 1.0 slow down speech; below 1.0 speeds it up
