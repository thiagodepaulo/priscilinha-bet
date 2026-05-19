from uuid import UUID
from supabase import Client
from fastapi import HTTPException
from ..schemas import BetCreate, BetRead


def create_bet(db: Client, data: BetCreate) -> BetRead:
    game = db.table("games").select("status").eq("id", str(data.game_id)).execute()
    if not game.data:
        raise HTTPException(status_code=404, detail="Jogo não encontrado")
    if game.data[0]["status"] == "finished":
        raise HTTPException(status_code=409, detail="Jogo já encerrado, apostas fechadas")

    existing = (
        db.table("bets")
        .select("id")
        .eq("bettor_id", str(data.bettor_id))
        .eq("game_id", str(data.game_id))
        .execute()
    )
    if existing.data:
        raise HTTPException(status_code=409, detail="Aposta já registrada para este jogo")

    bettor = db.table("bettors").select("id").eq("id", str(data.bettor_id)).execute()
    if not bettor.data:
        raise HTTPException(status_code=404, detail="Apostador não encontrado")

    payload = {
        "bettor_id": str(data.bettor_id),
        "game_id": str(data.game_id),
        "home_score": data.home_score,
        "away_score": data.away_score,
    }
    result = db.table("bets").insert(payload).execute()
    return BetRead(**result.data[0])


def list_bets_by_game(db: Client, game_id: UUID) -> list[BetRead]:
    result = db.table("bets").select("*").eq("game_id", str(game_id)).execute()
    return [BetRead(**row) for row in result.data]


def list_bets_by_bettor(db: Client, bettor_id: UUID) -> list[BetRead]:
    result = db.table("bets").select("*").eq("bettor_id", str(bettor_id)).execute()
    return [BetRead(**row) for row in result.data]


def delete_bet(db: Client, bet_id: UUID) -> None:
    result = db.table("bets").select("id", "game_id").eq("id", str(bet_id)).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Aposta não encontrada")
    game = db.table("games").select("status").eq("id", result.data[0]["game_id"]).execute()
    if game.data and game.data[0]["status"] == "finished":
        raise HTTPException(status_code=409, detail="Não é possível remover aposta de jogo encerrado")
    db.table("bets").delete().eq("id", str(bet_id)).execute()
