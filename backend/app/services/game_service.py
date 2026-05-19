from uuid import UUID
from supabase import Client
from fastapi import HTTPException
from ..schemas import GameCreate, GameRead, GameResultUpdate
from .scoring import calculate_points


def create_game(db: Client, data: GameCreate) -> GameRead:
    payload = data.model_dump()
    payload["match_date"] = payload["match_date"].isoformat()
    result = db.table("games").insert(payload).execute()
    return GameRead(**result.data[0])


def list_games(db: Client) -> list[GameRead]:
    result = db.table("games").select("*").order("match_date").execute()
    return [GameRead(**row) for row in result.data]


def get_game(db: Client, game_id: UUID) -> GameRead:
    result = db.table("games").select("*").eq("id", str(game_id)).execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Jogo não encontrado")
    return GameRead(**result.data[0])


def set_result(db: Client, game_id: UUID, data: GameResultUpdate) -> GameRead:
    game = get_game(db, game_id)
    if game.status == "finished":
        raise HTTPException(status_code=409, detail="Resultado já lançado")

    db.table("games").update({
        "home_score": data.home_score,
        "away_score": data.away_score,
        "status": "finished",
    }).eq("id", str(game_id)).execute()

    bets = db.table("bets").select("*").eq("game_id", str(game_id)).execute()
    for bet in bets.data:
        pts = calculate_points(bet["home_score"], bet["away_score"], data.home_score, data.away_score)
        db.table("bets").update({"points": pts}).eq("id", bet["id"]).execute()

    return get_game(db, game_id)


def delete_game(db: Client, game_id: UUID) -> None:
    get_game(db, game_id)
    db.table("games").delete().eq("id", str(game_id)).execute()
