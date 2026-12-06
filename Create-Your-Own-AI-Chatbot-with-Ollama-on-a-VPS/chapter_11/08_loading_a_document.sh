curl -F "file=@notes.txt" http://127.0.0.1:8000/documents
curl http://127.0.0.1:8000/chat/rag -d '{"message": "What does the document say about backups?"}'
