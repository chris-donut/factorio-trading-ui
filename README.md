# Factorio Trading UI

A visual, Factorio-like frontend for managing cryptocurrency trading agents powered by Claude Code.

## Overview

This application provides an intuitive, game-like interface for orchestrating multiple trading agents. Users can:
- Drag-and-drop nodes representing trading agents
- Connect agents with pipes showing data/capital flow
- Monitor real-time metrics and performance
- Configure and manage multi-agent trading workflows

## Architecture

- **Frontend**: React 18 + TypeScript + React Flow + Zustand
- **Backend**: FastAPI + SQLAlchemy (async) + PostgreSQL + Redis
- **Real-Time**: Socket.io WebSocket for live updates
- **Agent Integration**: Wraps existing polymarket-agent code

## Project Structure

```
factorio-trading-ui/
├── backend/
│   ├── api/              # API endpoints
│   ├── core/             # Core business logic
│   ├── db/               # Database configuration
│   ├── models/           # SQLAlchemy models
│   ├── websocket/        # WebSocket handlers
│   └── main.py           # FastAPI application
├── frontend/
│   └── src/
│       ├── components/   # React components
│       ├── hooks/        # Custom React hooks
│       ├── stores/       # Zustand state management
│       ├── types/        # TypeScript types
│       └── lib/          # Utility functions
└── docker-compose.yml    # Docker services
```

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Node.js 20+ (for local development)
- Python 3.11+ (for local development)

### Quick Start with Docker

1. **Clone and navigate to the project**:
   ```bash
   cd ~/factorio-trading-ui
   ```

2. **Create environment file**:
   ```bash
   cp backend/.env.example backend/.env
   ```

3. **Start all services**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### Local Development (without Docker)

**Backend**:
```bash
cd backend
pip install -e .
uvicorn main:socket_app --reload
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

## Features

### Phase 1 (Current)
- ✅ Basic project structure
- ✅ Docker Compose setup with PostgreSQL + Redis
- ✅ FastAPI backend with SQLAlchemy models
- ✅ React frontend with React Flow
- ✅ AgentNode and ResourcePoolNode components
- ✅ Workflow save/load to database
- ✅ WebSocket connection for real-time updates

### Upcoming Phases
- **Phase 2**: Agent execution (start/stop real agents, event streaming)
- **Phase 3**: Multi-type connections (data flow, capital allocation)
- **Phase 4**: Resource management dashboard
- **Phase 5**: Advanced features (conditional logic, approval gates)
- **Phase 6**: Polish and testing

## API Endpoints

### Workflows
- `GET /api/workflows` - List all workflows
- `GET /api/workflows/{id}` - Get specific workflow
- `POST /api/workflows` - Create new workflow
- `PUT /api/workflows/{id}` - Update workflow
- `DELETE /api/workflows/{id}` - Delete workflow

### WebSocket Events
- `connected` - Connection established
- `agent_state` - Agent state changed
- `trade_executed` - Trade executed
- `prediction_made` - Prediction generated
- `portfolio_updated` - Portfolio metrics updated

## Development

### Adding a New Node Type

1. Create component in `frontend/src/components/Nodes/`
2. Add type to `frontend/src/types/index.ts`
3. Register in `GraphCanvas.tsx` nodeTypes
4. Add creation button in `App.tsx`

### Adding API Endpoints

1. Create router in `backend/api/`
2. Import and include in `backend/main.py`
3. Create corresponding frontend API calls

## Integration with Existing Agents

This UI wraps your existing trading agents:
- `~/polymarket-agent` - Prediction market trading agent
- `~/trading-agent-harness` - Agent orchestration system

The integration is non-invasive (no changes to existing code), using an `AgentWrapper` adapter pattern.

## Troubleshooting

**Docker containers won't start**:
- Ensure ports 3000, 5432, 6379, 8000 are not in use
- Check Docker logs: `docker-compose logs`

**Frontend can't connect to backend**:
- Verify backend is running: `curl http://localhost:8000/health`
- Check browser console for CORS errors

**Database migration issues**:
- Reset database: `docker-compose down -v && docker-compose up`

## License

MIT

## Contributing

This is a personal project for managing trading agents. Feel free to fork and adapt for your use case!
