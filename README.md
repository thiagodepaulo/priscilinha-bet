# Bolão da Copa do Mundo

Sistema de bolão da Copa do Mundo sem dinheiro real. Apostadores registram palpites para cada jogo e ganham pontos conforme as regras abaixo.

## Regras de Pontuação

| Resultado | Pontos |
|-----------|--------|
| Placar exato | 3 pts |
| Acertou vencedor ou empate | 1 pt |
| Errou tudo | 0 pts |

---

## Estrutura do Projeto

```
priscilinha_bet/
├── backend/              # FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── db.py
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Lógica de negócio + scoring
│   │   └── routes/       # Endpoints REST
│   ├── requirements.txt
│   ├── render.yaml
│   └── .env.example
├── frontend/             # Next.js 14 + Tailwind
│   ├── src/app/
│   │   ├── games/        # CRUD de jogos + lançar resultado
│   │   ├── bettors/      # CRUD de apostadores
│   │   ├── bets/         # Registro de apostas
│   │   └── ranking/      # Ranking por jogo e geral
│   ├── vercel.json
│   └── .env.example
└── supabase/
    └── schema.sql        # Tabelas + RLS + View de ranking
```

---

## Setup Local

### 1. Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Acesse o SQL Editor e execute o conteúdo de `supabase/schema.sql`
3. Copie **Project URL** e **service_role key** em Settings → API

### 2. Backend

```bash
cd backend
cp .env.example .env
# Preencha SUPABASE_URL e SUPABASE_SERVICE_KEY no .env

python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt

uvicorn app.main:app --reload
# API disponível em http://localhost:8000
# Docs em http://localhost:8000/docs
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env.local
# Ajuste NEXT_PUBLIC_API_URL se necessário

npm install
npm run dev
# App disponível em http://localhost:3000
```

---

## API — Endpoints

### Apostadores
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/bettors/` | Cadastrar apostador |
| GET | `/api/bettors/` | Listar todos |
| GET | `/api/bettors/{id}` | Buscar por ID |
| DELETE | `/api/bettors/{id}` | Remover |

### Jogos
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/games/` | Cadastrar jogo |
| GET | `/api/games/` | Listar todos |
| GET | `/api/games/{id}` | Buscar por ID |
| PATCH | `/api/games/{id}/result` | Lançar resultado oficial |
| DELETE | `/api/games/{id}` | Remover |

### Apostas
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/bets/` | Registrar aposta |
| GET | `/api/bets/game/{game_id}` | Apostas por jogo |
| GET | `/api/bets/bettor/{bettor_id}` | Apostas por apostador |
| DELETE | `/api/bets/{id}` | Remover aposta (só se jogo pendente) |

### Ranking
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/ranking/game/{game_id}` | Ranking por partida |
| GET | `/api/ranking/overall` | Ranking geral (todos os jogos) |

---

## Deploy

### Backend → Render

1. Crie conta em [render.com](https://render.com)
2. New → Web Service → conecte o repositório GitHub
3. Selecione a pasta `backend/` como root directory (ou use o `render.yaml`)
4. Configure as variáveis de ambiente:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
   - `ALLOWED_ORIGINS` → URL do Vercel (ex: `https://meu-bolao.vercel.app`)
5. Build command: `pip install -r requirements.txt`
6. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### Frontend → Vercel

1. Crie conta em [vercel.com](https://vercel.com)
2. New Project → importe o repositório
3. Defina o **Root Directory** como `frontend/`
4. Adicione a variável de ambiente:
   - `NEXT_PUBLIC_API_URL` → URL do Render (ex: `https://bolao-backend.onrender.com/api`)
5. Clique em Deploy

---

## Segurança

- O backend usa a `service_role` key do Supabase (nunca exposta no frontend)
- RLS habilitado em todas as tabelas
- CORS configurado para aceitar apenas o domínio do frontend
- Placares negativos e apostas duplicadas são rejeitadas no backend
- Apostas em jogos já encerrados são bloqueadas
