"""Trade model for storing trade history."""

from datetime import datetime
from decimal import Decimal
from uuid import uuid4

from sqlalchemy import Column, DateTime, ForeignKey, Numeric, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from db.database import Base


class Trade(Base):
    """Represents a trade executed by an agent."""

    __tablename__ = "trades"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid4)
    agent_instance_id = Column(UUID(as_uuid=True), ForeignKey("agent_instances.id"), nullable=False)
    market_id = Column(String(255), nullable=False)
    market_question = Column(Text, nullable=False)
    side = Column(String(10), nullable=False)  # 'yes' | 'no'
    size_usd = Column(Numeric(10, 2), nullable=False)
    price = Column(Numeric(5, 4), nullable=False)
    predicted_probability = Column(Numeric(5, 4), nullable=True)
    edge = Column(Numeric(5, 4), nullable=True)
    pnl = Column(Numeric(10, 2), nullable=True)
    executed_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    def __repr__(self) -> str:
        return f"<Trade(id={self.id}, market={self.market_question[:50]}, side={self.side})>"

    def to_dict(self) -> dict:
        """Convert to dictionary for API responses."""
        return {
            "id": str(self.id),
            "agent_instance_id": str(self.agent_instance_id),
            "market_id": self.market_id,
            "market_question": self.market_question,
            "side": self.side,
            "size_usd": float(self.size_usd) if self.size_usd else None,
            "price": float(self.price) if self.price else None,
            "predicted_probability": float(self.predicted_probability) if self.predicted_probability else None,
            "edge": float(self.edge) if self.edge else None,
            "pnl": float(self.pnl) if self.pnl else None,
            "executed_at": self.executed_at.isoformat() if self.executed_at else None,
        }
