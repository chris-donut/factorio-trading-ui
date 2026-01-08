"""Performance snapshot model for time-series metrics."""

from datetime import datetime
from decimal import Decimal
from uuid import uuid4

from sqlalchemy import Column, DateTime, ForeignKey, Integer, Numeric
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from db.database import Base


class PerformanceSnapshot(Base):
    """Represents a point-in-time snapshot of agent performance."""

    __tablename__ = "performance_snapshots"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    agent_instance_id = Column(UUID(as_uuid=True), ForeignKey("agent_instances.id"), nullable=False)
    capital = Column(Numeric(10, 2), nullable=False)
    exposure = Column(Numeric(10, 2), nullable=False)
    pnl = Column(Numeric(10, 2), nullable=False)
    position_count = Column(Integer, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    def __repr__(self) -> str:
        return f"<PerformanceSnapshot(id={self.id}, pnl={self.pnl}, timestamp={self.timestamp})>"

    def to_dict(self) -> dict:
        """Convert to dictionary for API responses."""
        return {
            "id": str(self.id),
            "agent_instance_id": str(self.agent_instance_id),
            "capital": float(self.capital) if self.capital else None,
            "exposure": float(self.exposure) if self.exposure else None,
            "pnl": float(self.pnl) if self.pnl else None,
            "position_count": self.position_count,
            "timestamp": self.timestamp.isoformat() if self.timestamp else None,
        }
