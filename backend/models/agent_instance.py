"""Agent instance model for tracking running agents."""

from datetime import datetime
from typing import Optional
from uuid import uuid4

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from db.database import Base


class AgentInstance(Base):
    """Represents a running trading agent instance."""

    __tablename__ = "agent_instances"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    workflow_id = Column(UUID(as_uuid=True), ForeignKey("workflows.id"), nullable=True)
    node_id = Column(String(255), nullable=False)  # React Flow node ID
    agent_type = Column(String(50), nullable=False)  # 'polymarket' | 'harness'
    config_json = Column(JSON, nullable=False)  # Pydantic Settings as JSON
    state = Column(String(20), nullable=False, default="idle")  # 'idle' | 'running' | 'error'
    pid = Column(Integer, nullable=True)  # Process ID
    started_at = Column(DateTime(timezone=True), nullable=True)
    stopped_at = Column(DateTime(timezone=True), nullable=True)

    def __repr__(self) -> str:
        return f"<AgentInstance(id={self.id}, node_id={self.node_id}, state={self.state})>"

    def to_dict(self) -> dict:
        """Convert to dictionary for API responses."""
        return {
            "id": str(self.id),
            "workflow_id": str(self.workflow_id) if self.workflow_id else None,
            "node_id": self.node_id,
            "agent_type": self.agent_type,
            "config_json": self.config_json,
            "state": self.state,
            "pid": self.pid,
            "started_at": self.started_at.isoformat() if self.started_at else None,
            "stopped_at": self.stopped_at.isoformat() if self.stopped_at else None,
        }
