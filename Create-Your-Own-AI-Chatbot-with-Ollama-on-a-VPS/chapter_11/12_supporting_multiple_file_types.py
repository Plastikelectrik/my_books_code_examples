# Add to rag.py
from pypdf import PdfReader
from docx import Document as DocxDocument
import io

def extract_text(filename, raw_bytes):
    if filename.endswith(".pdf"):
        reader = PdfReader(io.BytesIO(raw_bytes))
        return "\n".join(page.extract_text() or "" for page in reader.pages)
    elif filename.endswith(".docx"):
        doc = DocxDocument(io.BytesIO(raw_bytes))
        return "\n".join(p.text for p in doc.paragraphs)
    else:
        return raw_bytes.decode("utf-8", errors="ignore")
