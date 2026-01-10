# CLAUDE.md - AI Assistant Guide

This document provides context for AI assistants working with the Factorio Trading UI codebase.

## Project Overview

Factorio Trading UI is a visual, game-like interface for managing cryptocurrency trading agents. Users can drag-and-drop nodes representing trading agents, connect them with pipes showing data/capital flow, and monitor real-time metrics. The project wraps existing trading agents (`polymarket-agent`, `trading-agent-harness`) without modifying their code.

**Current Status**: Phase 1 complete (MVP foundation). Ready for Phase 2 (agent execution).

## Quick Reference

```bash
# Backend development (from repo root)
cd backend && pip install -e . && uvicorn main:socket_app --reload --port 8000

# Frontend development (from repo root)
cd frontend && npm install && npm run dev

# Full stack with Docker
docker-compose up --build

# Access points
# Frontend:  http://localhost:3000 (or 3001 if 3000 occupied)
# Backend:   http://localhost:8000
# API Docs:  http://localhost:8000/docs
# WebSocket: ws://localhost:8000 (Socket.IO)
```

## Architecture

```
factorio-trading-ui/
├── backend/                 # FastAPI Python server
│   ├── main.py             # App entry + Socket.IO setup
│   ├── api/workflows.py    # REST endpoints for workflows
│   ├── models/             # SQLAlchemy ORM models
│   │   ├── workflow.py     # Graph state persistence
│   │   ├── agent_instance.py
│   │   ├── trade.py
│   │   └── performance_snapshot.py
│   ├── db/database.py      # Async SQLAlchemy session
│   ├── core/               # (Empty - future business logic)
│   └── websocket/          # (Empty - future WS handlers)
├── frontend/               # React TypeScript app
│   └── src/
│       ├── App.tsx         # Main app + toolbar
│       ├── components/
│       │   ├── Graph/GraphCanvas.tsx  # React Flow canvas
│       │   └── Nodes/
│       │       ├── AgentNode.tsx      # Trading agent node
│       │       └── ResourcePoolNode.tsx
│       ├── stores/graphStore.ts  # Zustand state
│       ├── hooks/useWebSocket.ts # Socket.IO client
│       └── types/index.ts        # TypeScript definitions
└── docker-compose.yml      # PostgreSQL + Redis + services
```

## Tech Stack

**Backend**: Python 3.9+, FastAPI, SQLAlchemy 2.0 (async), Socket.IO, Pydantic
**Frontend**: React 18, TypeScript, React Flow, Zustand, Tailwind CSS, Vite
**Database**: SQLite (dev) / PostgreSQL (production)
**Real-time**: Socket.IO (WebSocket with polling fallback)

## Key Patterns and Conventions

### Backend

- **Async everywhere**: All database operations use `async/await` with `AsyncSession`
- **Pydantic models**: Request/response validation via Pydantic schemas
- **JSON storage**: Complex state (graph nodes/edges) stored as JSON in database
- **Linting**: ruff with 100 char line length, E/F/I/N/W rules
- **Type hints**: Use `Optional[T]` not `T | None` (Python 3.9 compat)

### Frontend

- **State management**: Zustand store in `stores/graphStore.ts`
- **Path alias**: `@/` maps to `src/` (configured in vite.config.ts and tsconfig.json)
- **Component pattern**: Memoized functional components with TypeScript
- **Styling**: Tailwind CSS with HSL-based CSS variables for theming
- **ESLint**: Strict mode, no unused variables allowed

### Node Types

Current node types registered in React Flow:
- `agent` - Trading agent (AgentNode.tsx)
- `resource-pool` - Capital pool (ResourcePoolNode.tsx)

To add a new node type:
1. Create component in `frontend/src/components/Nodes/`
2. Add type to `frontend/src/types/index.ts`
3. Register in `GraphCanvas.tsx` nodeTypes object
4. Add creation button in `App.tsx` toolbar

### State Values

Node states: `'idle' | 'running' | 'error' | 'processing'`
Connection types: `'data-flow' | 'capital-allocation' | 'dependency'`

## Database Schema

Four main tables (see `backend/models/`):

1. **workflows**: `id`, `name`, `description`, `graph_json` (nodes/edges/viewport), timestamps
2. **agent_instances**: Links to workflow, tracks process state (idle/running/error), stores PID
3. **trades**: Trade history with market info, side, size, price, pnl
4. **performance_snapshots**: Time-series metrics (capital, exposure, pnl, position_count)

Database auto-initializes on FastAPI startup via `create_all()`.

## API Endpoints

```
GET    /                    # Health check
GET    /health              # Health status
GET    /api/workflows       # List workflows (paginated)
GET    /api/workflows/{id}  # Get workflow
POST   /api/workflows       # Create workflow
PUT    /api/workflows/{id}  # Update workflow
DELETE /api/workflows/{id}  # Delete workflow
```

WebSocket events (Socket.IO):
- `connect`/`disconnect` - Connection lifecycle
- `connected` - Server acknowledgment
- `agent_state`, `trade_executed`, `prediction_made`, `portfolio_updated` - (planned for Phase 2)

## Known Issues / Missing Components

1. **Missing utility file**: `frontend/src/lib/utils.ts` is imported but doesn't exist
   - Needs: `cn()` (classnames), `formatCurrency()`, `formatPercent()`

2. **Empty placeholder directories**:
   - `backend/core/` - Reserved for business logic
   - `backend/websocket/` - Reserved for WebSocket event handlers

3. **No testing infrastructure**: No test files, pytest/vitest config, or coverage setup

4. **Docker not validated**: Docker Compose config exists but hasn't been tested on host

## Development Workflow

### Adding Backend Functionality

1. Create/modify models in `backend/models/`
2. Add API router in `backend/api/`
3. Include router in `backend/main.py`
4. Test via Swagger UI at `/docs`

### Adding Frontend Features

1. Define types in `frontend/src/types/index.ts`
2. Add state/actions to `frontend/src/stores/graphStore.ts`
3. Create components in `frontend/src/components/`
4. Wire up in `App.tsx` or `GraphCanvas.tsx`

### Environment Variables

Backend (`backend/.env`):
```
DATABASE_URL=postgresql+asyncpg://user:pass@localhost:5432/factorio
REDIS_URL=redis://localhost:6379/0
CORS_ORIGINS=["http://localhost:3000"]
POLYMARKET_AGENT_PATH=~/polymarket-agent
AGENT_HARNESS_PATH=~/trading-agent-harness
```

## Phase Roadmap

- **Phase 1** (COMPLETE): Basic structure, Docker, React Flow canvas, workflow persistence
- **Phase 2** (NEXT): Agent execution, start/stop lifecycle, event streaming
- **Phase 3**: Multi-type connections (data flow, capital allocation, dependency)
- **Phase 4**: Resource management dashboard
- **Phase 5**: Advanced features (conditional logic, approval gates)
- **Phase 6**: Polish and testing

## Important Files to Read First

When understanding this codebase, read in this order:

1. `frontend/src/types/index.ts` - Core type definitions
2. `frontend/src/stores/graphStore.ts` - State management logic
3. `frontend/src/App.tsx` - Main UI structure
4. `frontend/src/components/Graph/GraphCanvas.tsx` - React Flow setup
5. `backend/main.py` - API entry point
6. `backend/models/workflow.py` - Database schema
7. `backend/api/workflows.py` - REST endpoints

## Code Style Guidelines

- **No unnecessary comments**: Code should be self-documenting
- **Prefer small functions**: Single responsibility
- **Use TypeScript strictly**: No `any` types, define interfaces
- **Error handling**: Async operations should handle errors gracefully
- **Naming**: camelCase for JS/TS, snake_case for Python

## Common Tasks

### Save/Load Workflow
The graph state (nodes, edges, viewport) is serialized to JSON and stored in the `graph_json` column of the workflows table. Use the Zustand store's `saveWorkflow()` and `loadWorkflow()` actions.

### Add a New Node to Canvas
Call `graphStore.addNode(type, position)` where type is one of the registered node types.

### Connect to WebSocket
Use the `useWebSocket` hook which returns `{ socket, isConnected, emit, subscribe }`.

### Query Database Directly
SQLite database location: `backend/factorio_trading.db`
```bash
sqlite3 backend/factorio_trading.db ".tables"
sqlite3 backend/factorio_trading.db "SELECT * FROM workflows;"
```
