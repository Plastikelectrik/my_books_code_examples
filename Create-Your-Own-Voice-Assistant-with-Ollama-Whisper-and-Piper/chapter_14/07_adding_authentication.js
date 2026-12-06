const token = localStorage.getItem("token");
socket = new WebSocket(`wss://${location.host}/ws/voice?token=${token}`);
