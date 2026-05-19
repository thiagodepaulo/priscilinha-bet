from pydantic import BaseModel
from uuid import UUID


class RankingEntry(BaseModel):
    position: int
    bettor_id: UUID
    bettor_name: str
    bet_home: int
    bet_away: int
    points: int
