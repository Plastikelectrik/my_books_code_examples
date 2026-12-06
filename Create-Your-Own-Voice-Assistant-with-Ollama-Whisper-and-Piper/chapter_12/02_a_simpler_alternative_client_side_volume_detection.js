function listenForVolume(audioContext, stream, threshold = 0.02) {
  const analyser = audioContext.createAnalyser();
  const source = audioContext.createMediaStreamSource(stream);
  source.connect(analyser);
  const data = new Float32Array(analyser.fftSize);

  function checkVolume() {
    analyser.getFloatTimeDomainData(data);
    const rms = Math.sqrt(data.reduce((sum, x) => sum + x * x, 0) / data.length);
    if (rms > threshold && !isRecording) {
      startStreaming();
    }
    requestAnimationFrame(checkVolume);
  }
  checkVolume();
}
