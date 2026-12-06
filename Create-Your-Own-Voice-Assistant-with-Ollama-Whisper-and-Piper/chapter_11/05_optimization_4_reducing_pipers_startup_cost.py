import requests as req

def synthesize_via_server(text, output_path="reply.wav"):
    response = req.post("http://127.0.0.1:5001", data=text.encode())
    with open(output_path, "wb") as f:
        f.write(response.content)
    return output_path
