from uuid import UUID
from supabase import Client
from fastapi import HTTPException
from ..schemas import BettorCreate, BettorRead


def create_bettor(db: Client, data: BettorCreate) -> BettorRead:
    existing = db.table("bettors").select("id").eq("email", data.email).execute()
    if existing.data:
        raise HTTPException(status_code=409, detail="Email já cadastrado")
    result = db.table("bettors").insert(data.model_dump()).execute()
    return BettorRead(**result.data[0])


def list_bettors(db: Client) -> list[BettorRead]:
    result = db.table("bettors").select("*").order("name").execute()
    return [BettorRead(**row) for row in result.data]


def get_bettor(db: Client, bettor_id: UUID) -> BettorRead:
    result = db.table("bettors").select("*").eq("id", str(bettor_id)).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Apostador não encontrado")
    return BettorRead(**result.data[0])


def delete_bettor(db: Client, bettor_id: UUID) -> None:
    get_bettor(db, bettor_id)
    db.table("bettors").delete().eq("id", str(bettor_id)).execute()
