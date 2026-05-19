Quero que você crie um sistema completo de bolão da Copa do Mundo sem dinheiro real, usando FastAPI em Python no backend, Supabase como banco/auth e frontend web responsivo.

Requisitos:
- Cadastrar jogos.
- Cadastrar apostadores.
- Permitir apostas em cada jogo.
- Permitir lançar o resultado oficial do jogo.
- Calcular automaticamente a pontuação dos apostadores.
- Gerar ranking por partida.
- Mostrar ordem de pontuação por jogo.
- Sem pagamento e sem apostas em dinheiro.

Stack:
- Backend: FastAPI.
- Banco/Auth: Supabase.
- Frontend: Next.js ou React.
- Deploy: Vercel para frontend e Render para backend.

Regras de pontuação:
- Resultado exato: 3 pontos.
- Acertou vencedor ou empate: 1 ponto.
- Errou tudo: 0 pontos.

Entregue:
1. Estrutura de pastas do projeto.
2. SQL das tabelas no Supabase.
3. Backend FastAPI com rotas CRUD.
4. Função de cálculo de pontuação.
5. Endpoint de ranking por jogo.
6. Telas básicas do frontend.
7. Instruções de deploy.
8. Arquivo .env.example.

Prioridades:
- Código simples e organizado.
- Separação por camadas: routes, services, models, schemas, db.
- Segurança com RLS no Supabase.
- Foco em MVP funcional primeiro.