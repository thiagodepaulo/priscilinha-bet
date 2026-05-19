from uuid import UUID
from fastapi import APIRouter, Depends
from supabase import Client
from ..db import get_supabase
from ..schemas import RankingEntry
from ..services import get_ranking_by_game, get_overall_ranking

router = APIRouter(prefix="/ranking", tags=["ranking"])


@router.get("/game/{game_id}", response_model=list[RankingEntry])
def game_ranking(game_id: UUID, db: Client = Depends(get_supabase)):
    return get_ranking_by_game(db, game_id)


@router.get("/overall")
def overall_ranking(db: Client = Depends(get_supabase)):
    return get_overall_ranking(db)
