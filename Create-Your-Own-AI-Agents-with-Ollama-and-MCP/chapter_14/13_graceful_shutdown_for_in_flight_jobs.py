from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield
    trace_logger.info("Shutting down — waiting for in-flight jobs")

app = FastAPI(lifespan=lifespan)
