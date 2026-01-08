"""Workflow API endpoints for CRUD operations."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from db.database import get_db
from models.workflow import Workflow

router = APIRouter()


class WorkflowCreate(BaseModel):
    """Request model for creating a workflow."""
    name: str
    description: Optional[str] = None
    graph_json: dict


class WorkflowUpdate(BaseModel):
    """Request model for updating a workflow."""
    name: Optional[str] = None
    description: Optional[str] = None
    graph_json: Optional[dict] = None


@router.get("/", response_model=List[dict])
async def list_workflows(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db)
):
    """List all workflows."""
    result = await db.execute(
        select(Workflow)
        .offset(skip)
        .limit(limit)
        .order_by(Workflow.updated_at.desc())
    )
    workflows = result.scalars().all()
    return [workflow.to_dict() for workflow in workflows]


@router.get("/{workflow_id}", response_model=dict)
async def get_workflow(
    workflow_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get a specific workflow by ID."""
    result = await db.execute(
        select(Workflow).where(Workflow.id == workflow_id)
    )
    workflow = result.scalar_one_or_none()

    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")

    return workflow.to_dict()


@router.post("/", response_model=dict, status_code=201)
async def create_workflow(
    workflow_data: WorkflowCreate,
    db: AsyncSession = Depends(get_db)
):
    """Create a new workflow."""
    workflow = Workflow(
        name=workflow_data.name,
        description=workflow_data.description,
        graph_json=workflow_data.graph_json,
    )

    db.add(workflow)
    await db.commit()
    await db.refresh(workflow)

    return workflow.to_dict()


@router.put("/{workflow_id}", response_model=dict)
async def update_workflow(
    workflow_id: UUID,
    workflow_data: WorkflowUpdate,
    db: AsyncSession = Depends(get_db)
):
    """Update an existing workflow."""
    result = await db.execute(
        select(Workflow).where(Workflow.id == workflow_id)
    )
    workflow = result.scalar_one_or_none()

    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")

    # Update fields if provided
    if workflow_data.name is not None:
        workflow.name = workflow_data.name
    if workflow_data.description is not None:
        workflow.description = workflow_data.description
    if workflow_data.graph_json is not None:
        workflow.graph_json = workflow_data.graph_json

    await db.commit()
    await db.refresh(workflow)

    return workflow.to_dict()


@router.delete("/{workflow_id}", status_code=204)
async def delete_workflow(
    workflow_id: UUID,
    db: AsyncSession = Depends(get_db)
):
    """Delete a workflow."""
    result = await db.execute(
        select(Workflow).where(Workflow.id == workflow_id)
    )
    workflow = result.scalar_one_or_none()

    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")

    await db.delete(workflow)
    await db.commit()

    return None
