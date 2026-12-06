# Add CORS middleware to main.py for local testing:
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, allow_origins=["*"])
# Chapter 12’s reverse proxy makes this unnecessary in production.
