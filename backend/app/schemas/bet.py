from pydantic import BaseModel, field_validator
from datetime import datetime
from uuid import UUID


class BetCreate(BaseModel):
    bettor_id: UUID
    game_id: UUID
    home_score: int
    away_score: int

    @field_validator("home_score", "away_score")
    @classmethod
    def score_non_negative(cls, v: int) -> int:
        if v < 0:
            raise ValueError("Placar não pode ser negativo")
        return v


class BetRead(BaseModel):
    id: UUID
    bettor_id: UUID
    game_id: UUID
    home_score: int
    away_score: int
    points: int
    created_at: datetime
