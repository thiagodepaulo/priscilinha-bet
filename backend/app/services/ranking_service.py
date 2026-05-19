from uuid import UUID
from supabase import Client
from fastapi import HTTPException
from ..schemas import RankingEntry


def get_ranking_by_game(db: Client, game_id: UUID) -> list[RankingEntry]:
    game = db.table("games").select("status").eq("id", str(game_id)).execute()
    if not game.data:
        raise HTTPException(status_code=404, detail="Jogo não encontrado")

    result = (
        db.table("ranking_by_game")
        .select("*")
        .eq("game_id", str(game_id))
        .order("position")
        .execute()
    )
    return [
        RankingEntry(
            position=row["position"],
            bettor_id=row["bettor_id"],
            bettor_name=row["bettor_name"],
            bet_home=row["bet_home"],
            bet_away=row["bet_away"],
            points=row["points"],
        )
        for row in result.data
    ]


def get_overall_ranking(db: Client) -> list[dict]:
    result = db.table("bets").select("bettor_id, bettors(name), points").execute()
    totals: dict[str, dict] = {}
    for row in result.data:
        bid = row["bettor_id"]
        if bid not in totals:
            totals[bid] = {"bettor_id": bid, "bettor_name": row["bettors"]["name"], "total_points": 0}
        totals[bid]["total_points"] += row["points"]

    ranked = sorted(totals.values(), key=lambda x: x["total_points"], reverse=True)
    for i, entry in enumerate(ranked, start=1):
        entry["position"] = i
    return ranked
