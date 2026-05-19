from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routes import bettors_router, games_router, bets_router, ranking_router

app = FastAPI(
    title="Bolão da Copa",
    description="Sistema de bolão da Copa do Mundo sem dinheiro real",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(bettors_router, prefix="/api")
app.include_router(games_router, prefix="/api")
app.include_router(bets_router, prefix="/api")
app.include_router(ranking_router, prefix="/api")


@app.get("/health")
def health():
    return {"status": "ok"}
