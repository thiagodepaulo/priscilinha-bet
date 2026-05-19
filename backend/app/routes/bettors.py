from uuid import UUID
from fastapi import APIRouter, Depends
from supabase import Client
from ..db import get_supabase
from ..schemas import BettorCreate, BettorRead
from ..services import create_bettor, list_bettors, get_bettor, delete_bettor

router = APIRouter(prefix="/bettors", tags=["apostadores"])


@router.post("/", response_model=BettorRead, status_code=201)
def create(data: BettorCreate, db: Client = Depends(get_supabase)):
    return create_bettor(db, data)


@router.get("/", response_model=list[BettorRead])
def list_all(db: Client = Depends(get_supabase)):
    return list_bettors(db)


@router.get("/{bettor_id}", response_model=BettorRead)
def get_one(bettor_id: UUID, db: Client = Depends(get_supabase)):
    return get_bettor(db, bettor_id)


@router.delete("/{bettor_id}", status_code=204)
def delete(bettor_id: UUID, db: Client = Depends(get_supabase)):
    delete_bettor(db, bettor_id)
