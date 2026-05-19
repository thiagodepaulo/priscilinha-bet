from uuid import UUID
from fastapi import APIRouter, Depends
from supabase import Client
from ..db import get_supabase
from ..schemas import GameCreate, GameRead, GameResultUpdate
from ..services import create_game, list_games, get_game, set_result, delete_game

router = APIRouter(prefix="/games", tags=["jogos"])


@router.post("/", response_model=GameRead, status_code=201)
def create(data: GameCreate, db: Client = Depends(get_supabase)):
    return create_game(db, data)


@router.get("/", response_model=list[GameRead])
def list_all(db: Client = Depends(get_supabase)):
    return list_games(db)


@router.get("/{game_id}", response_model=GameRead)
def get_one(game_id: UUID, db: Client = Depends(get_supabase)):
    return get_game(db, game_id)


@router.patch("/{game_id}/result", response_model=GameRead)
def update_result(game_id: UUID, data: GameResultUpdate, db: Client = Depends(get_supabase)):
    return set_result(db, game_id, data)


@router.delete("/{game_id}", status_code=204)
def delete(game_id: UUID, db: Client = Depends(get_supabase)):
    delete_game(db, game_id)
