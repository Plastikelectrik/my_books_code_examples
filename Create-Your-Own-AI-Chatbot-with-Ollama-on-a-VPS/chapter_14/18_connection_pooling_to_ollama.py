# In main.py, replace the bare "requests" module calls with a shared session:
session = requests.Session()
adapter = requests.adapters.HTTPAdapter(pool_connections=10, pool_maxsize=10)
session.mount("http://", adapter)

# Then use session.post(...) everywhere main.py previously used requests.post(...)
