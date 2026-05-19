"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import api, { Bet, Bettor, Game } from "@/lib/api";

export default function BetsPage() {
  const [bets, setBets] = useState<Bet[]>([]);
  const [bettors, setBettors] = useState<Bettor[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [form, setForm] = useState({ bettor_id: "", game_id: "", home_score: "0", away_score: "0" });
  const [error, setError] = useState("");

  const load = async () => {
    const [betsRes, bettorsRes, gamesRes] = await Promise.all([
      api.get<Bet[]>("/bets/game/00000000-0000-0000-0000-000000000000").catch(() => ({ data: [] as Bet[] })),
      api.get<Bettor[]>("/bettors"),
      api.get<Game[]>("/games"),
    ]);
    setBettors(bettorsRes.data);
    const pendingGames = gamesRes.data;
    setGames(pendingGames);

    const allBets: Bet[] = [];
    await Promise.all(
      pendingGames.map(async (g) => {
        const r = await api.get<Bet[]>(`/bets/game/${g.id}`);
        allBets.push(...r.data);
      })
    );
    setBets(allBets);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/bets", {
        bettor_id: form.bettor_id,
        game_id: form.game_id,
        home_score: Number(form.home_score),
        away_score: Number(form.away_score),
      });
      setForm({ ...form, home_score: "0", away_score: "0" });
      load();
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Erro ao registrar aposta");
    }
  };

  const bettorName = (id: string) => bettors.find((b) => b.id === id)?.name ?? id;
  const gameLabel = (id: string) => {
    const g = games.find((g) => g.id === id);
    return g ? `${g.home_team} x ${g.away_team}` : id;
  };

  const pendingGames = games.filter((g) => g.status === "pending");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Apostas</h1>

      <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 mb-8 grid gap-3 md:grid-cols-5">
        <select
          className="border rounded p-2"
          value={form.bettor_id}
          onChange={(e) => setForm({ ...form, bettor_id: e.target.value })}
          required
        >
          <option value="">Apostador...</option>
          {bettors.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>

        <select
          className="border rounded p-2"
          value={form.game_id}
          onChange={(e) => setForm({ ...form, game_id: e.target.value })}
          required
        >
          <option value="">Jogo...</option>
          {pendingGames.map((g) => (
            <option key={g.id} value={g.id}>{g.home_team} x {g.away_team}</option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <input
            className="border rounded p-2 w-16 text-center"
            type="number" min={0}
            value={form.home_score}
            onChange={(e) => setForm({ ...form, home_score: e.target.value })}
            required
          />
          <span className="font-bold">x</span>
          <input
            className="border rounded p-2 w-16 text-center"
            type="number" min={0}
            value={form.away_score}
            onChange={(e) => setForm({ ...form, away_score: e.target.value })}
            required
          />
        </div>

        <button className="bg-primary text-white rounded p-2 font-semibold hover:opacity-90 md:col-span-2" type="submit">
          Registrar Aposta
        </button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Apostador</th>
              <th className="p-3">Jogo</th>
              <th className="p-3 text-center">Palpite</th>
              <th className="p-3 text-center">Pontos</th>
            </tr>
          </thead>
          <tbody>
            {bets.map((b) => (
              <tr key={b.id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{bettorName(b.bettor_id)}</td>
                <td className="p-3 text-gray-600">{gameLabel(b.game_id)}</td>
                <td className="p-3 text-center font-mono">{b.home_score} x {b.away_score}</td>
                <td className="p-3 text-center">
                  <span className={`font-bold ${b.points === 3 ? "text-green-600" : b.points === 1 ? "text-yellow-600" : "text-gray-400"}`}>
                    {b.points} pt{b.points !== 1 ? "s" : ""}
                  </span>
                </td>
              </tr>
            ))}
            {bets.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-gray-400 text-center">Nenhuma aposta registrada.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
