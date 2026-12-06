# In tests, override the dependency with a fake:
from main import app, get_ollama_client

class FakeClient:
    def post(self, url, json):
        class FakeResponse:
            def json(self): return {"message": {"content": "fake reply"}}
        return FakeResponse()

app.dependency_overrides[get_ollama_client] = lambda: FakeClient()
