# load_test.py
import asyncio, time
import websockets

async def simulate_turn(uri, audio_data):
    async with websockets.connect(uri) as ws:
        start = time.time()
        chunk_size = 4096
        for i in range(0, len(audio_data), chunk_size):
            await ws.send(audio_data[i:i+chunk_size])
            await asyncio.sleep(0.05)
        return time.time() - start

async def run_load_test(uri, audio_path, concurrent_users=3):
    with open(audio_path, "rb") as f:
        audio_data = f.read()
    tasks = [simulate_turn(uri, audio_data) for _ in range(concurrent_users)]
    results = await asyncio.gather(*tasks)
    print(f"{concurrent_users} concurrent users: avg {sum(results)/len(results):.2f}s")

asyncio.run(run_load_test("ws://localhost:8000/ws/voice", "test.webm"))
