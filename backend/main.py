"""Main FastAPI application."""

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import socketio

from db.database import init_db, close_db

# Get CORS origins from environment
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup/shutdown events."""
    # Startup
    await init_db()
    print("✅ Database initialized")

    yield

    # Shutdown
    await close_db()
    print("✅ Database connection closed")


# Create FastAPI app
app = FastAPI(
    title="Factorio Trading UI API",
    description="Backend API for Factorio-like trading agent management",
    version="0.1.0",
    lifespan=lifespan,
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Socket.IO server
sio = socketio.AsyncServer(
    async_mode="asgi",
    cors_allowed_origins=CORS_ORIGINS,
)

# Wrap FastAPI app with Socket.IO
socket_app = socketio.ASGIApp(sio, app)


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "name": "Factorio Trading UI API",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/health")
async def health():
    """Health check endpoint."""
    return {"status": "healthy"}


@sio.event
async def connect(sid, environ):
    """Socket.IO connect event."""
    print(f"✅ Client connected: {sid}")
    await sio.emit("connected", {"status": "connected"}, to=sid)


@sio.event
async def disconnect(sid):
    """Socket.IO disconnect event."""
    print(f"❌ Client disconnected: {sid}")


# Import and include routers
from api import workflows

app.include_router(workflows.router, prefix="/api/workflows", tags=["workflows"])
# app.include_router(agents.router, prefix="/api/agents", tags=["agents"])
# app.include_router(metrics.router, prefix="/api/metrics", tags=["metrics"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:socket_app", host="0.0.0.0", port=8000, reload=True)
