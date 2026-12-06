from fastapi import UploadFile
from rag import add_document

@app.post("/documents")
async def upload_document(file: UploadFile):
    content = (await file.read()).decode("utf-8", errors="ignore")
    add_document(file.filename, content)
    return {"status": "indexed", "filename": file.filename}
