from pydantic import BaseModel
from datetime import datetime
from uuid import UUID
from typing import Optional


class GameCreate(BaseModel):
    home_team: str
    away_team: str
    match_date: datetime


class GameResultUpdate(BaseModel):
    home_score: int
    away_score: int


class GameRead(BaseModel):
    id: UUID
    home_team: str
    away_team: str
    match_date: datetime
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    status: str
    created_at: datetime
