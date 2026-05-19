from .bettors import router as bettors_router
from .games import router as games_router
from .bets import router as bets_router
from .ranking import router as ranking_router

__all__ = ["bettors_router", "games_router", "bets_router", "ranking_router"]
