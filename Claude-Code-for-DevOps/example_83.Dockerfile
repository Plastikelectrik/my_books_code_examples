# Book: Claude Code for DevOps — Example 83
FROM python:3.12
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
ENV DB_PASSWORD=changeme
EXPOSE 8000
CMD uvicorn app.main:app --host 0.0.0.0 --port 8000
