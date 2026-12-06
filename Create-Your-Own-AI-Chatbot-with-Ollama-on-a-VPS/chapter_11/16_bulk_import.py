# bulk_import.py
import os
from rag import add_document
from chunking import chunk_text

DOCS_DIR = "./documents"

for filename in os.listdir(DOCS_DIR):
    path = os.path.join(DOCS_DIR, filename)
    if not os.path.isfile(path):
        continue
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        text = f.read()
    print(f"Indexing {filename} ({len(text)} chars)...")
    add_document(filename, text)

print("Bulk import complete.")
