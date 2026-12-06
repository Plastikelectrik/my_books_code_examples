# routes_chat.py
from fastapi import APIRouter
router = APIRouter(prefix="/v1")

@router.post("/chat")
def chat(req: ChatRequest):
    ...
