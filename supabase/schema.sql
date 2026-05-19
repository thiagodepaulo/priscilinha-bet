-- Habilitar extensão UUID
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Tabela de apostadores
CREATE TABLE IF NOT EXISTS bettors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de jogos
CREATE TABLE IF NOT EXISTS games (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    home_team TEXT NOT NULL,
    away_team TEXT NOT NULL,
    match_date TIMESTAMPTZ NOT NULL,
    home_score INTEGER,
    away_score INTEGER,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'finished')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de apostas
CREATE TABLE IF NOT EXISTS bets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bettor_id UUID NOT NULL REFERENCES bettors(id) ON DELETE CASCADE,
    game_id UUID NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    home_score INTEGER NOT NULL CHECK (home_score >= 0),
    away_score INTEGER NOT NULL CHECK (away_score >= 0),
    points INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(bettor_id, game_id)
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_bets_bettor_id ON bets(bettor_id);
CREATE INDEX IF NOT EXISTS idx_bets_game_id ON bets(game_id);
CREATE INDEX IF NOT EXISTS idx_games_status ON games(status);

-- RLS (Row Level Security)
ALTER TABLE bettors ENABLE ROW LEVEL SECURITY;
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE bets ENABLE ROW LEVEL SECURITY;

-- Políticas: leitura pública para todos
CREATE POLICY "bettors_select_all" ON bettors FOR SELECT USING (true);
CREATE POLICY "games_select_all" ON games FOR SELECT USING (true);
CREATE POLICY "bets_select_all" ON bets FOR SELECT USING (true);

-- Políticas: escrita apenas via service_role (backend)
CREATE POLICY "bettors_insert_service" ON bettors FOR INSERT WITH CHECK (true);
CREATE POLICY "bettors_update_service" ON bettors FOR UPDATE USING (true);
CREATE POLICY "bettors_delete_service" ON bettors FOR DELETE USING (true);

CREATE POLICY "games_insert_service" ON games FOR INSERT WITH CHECK (true);
CREATE POLICY "games_update_service" ON games FOR UPDATE USING (true);
CREATE POLICY "games_delete_service" ON games FOR DELETE USING (true);

CREATE POLICY "bets_insert_service" ON bets FOR INSERT WITH CHECK (true);
CREATE POLICY "bets_update_service" ON bets FOR UPDATE USING (true);
CREATE POLICY "bets_delete_service" ON bets FOR DELETE USING (true);

-- View de ranking por jogo
CREATE OR REPLACE VIEW ranking_by_game AS
SELECT
    b.game_id,
    g.home_team,
    g.away_team,
    g.match_date,
    bt.id AS bettor_id,
    bt.name AS bettor_name,
    b.home_score AS bet_home,
    b.away_score AS bet_away,
    b.points,
    RANK() OVER (PARTITION BY b.game_id ORDER BY b.points DESC) AS position
FROM bets b
JOIN bettors bt ON bt.id = b.bettor_id
JOIN games g ON g.id = b.game_id;
