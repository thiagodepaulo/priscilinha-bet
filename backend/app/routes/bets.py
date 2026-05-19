from uuid import UUID
from fastapi import APIRouter, Depends
from supabase import Client
from ..db import get_supabase
from ..schemas import BetCreate, BetRead
from ..services import create_bet, list_bets_by_game, list_bets_by_bettor, delete_bet

router = APIRouter(prefix="/bets", tags=["apostas"])


@router.post("/", response_model=BetRead, status_code=201)
def create(data: BetCreate, db: Client = Depends(get_supabase)):
    return create_bet(db, data)


@router.get("/game/{game_id}", response_model=list[BetRead])
def by_game(game_id: UUID, db: Client = Depends(get_supabase)):
    return list_bets_by_game(db, game_id)


@router.get("/bettor/{bettor_id}", response_model=list[BetRead])
def by_bettor(bettor_id: UUID, db: Client = Depends(get_supabase)):
    return list_bets_by_bettor(db, bettor_id)


@router.delete("/{bet_id}", status_code=204)
def delete(bet_id: UUID, db: Client = Depends(get_supabase)):
    delete_bet(db, bet_id)
