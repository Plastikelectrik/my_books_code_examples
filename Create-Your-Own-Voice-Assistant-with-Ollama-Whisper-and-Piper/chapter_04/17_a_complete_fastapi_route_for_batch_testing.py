# In main.py, only during development:
import os
if os.environ.get("ENV") == "development":
    from dev_routes import dev_router
    app.include_router(dev_router)
