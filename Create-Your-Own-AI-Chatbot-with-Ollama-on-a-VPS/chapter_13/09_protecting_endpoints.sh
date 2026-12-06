TOKEN=$(curl -s http://127.0.0.1:8000/login -d '{"username":"you","password":"yourpassword"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['token'])")
curl http://127.0.0.1:8000/chat -H "Authorization: Bearer $TOKEN" -d '{"message": "hello"}'
# Without the header, this now correctly returns 401:
curl http://127.0.0.1:8000/chat -d '{"message": "hello"}'
