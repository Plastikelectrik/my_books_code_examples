# test_ws_client.py
import asyncio, websockets

async def test_stream(audio_path):
    uri = "ws://localhost:8000/ws/voice"
    async with websockets.connect(uri) as websocket:
        with open(audio_path, "rb") as f:
            audio_data = f.read()
        chunk_size = 4096
        for i in range(0, len(audio_data), chunk_size):
            await websocket.send(audio_data[i:i+chunk_size])
            await asyncio.sleep(0.05)
        print("Finished sending, closing connection")

asyncio.run(test_stream("test.webm"))
