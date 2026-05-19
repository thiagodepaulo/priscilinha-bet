"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import api, { Game } from "@/lib/api";

export default function GamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [form, setForm] = useState({ home_team: "", away_team: "", match_date: "" });
  const [result, setResult] = useState<{ gameId: string; home: string; away: string } | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    const res = await api.get<Game[]>("/games");
    setGames(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/games", form);
      setForm({ home_team: "", away_team: "", match_date: "" });
      load();
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Erro ao criar jogo");
    }
  };

  const handleResult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result) return;
    setError("");
    try {
      await api.patch(`/games/${result.gameId}/result`, {
        home_score: Number(result.home),
        away_score: Number(result.away),
      });
      setResult(null);
      load();
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Erro ao lançar resultado");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Jogos</h1>

      <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 mb-8 grid gap-3 md:grid-cols-4">
        <input
          className="border rounded p-2 col-span-1"
          placeholder="Time da casa"
          value={form.home_team}
          onChange={(e) => setForm({ ...form, home_team: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 col-span-1"
          placeholder="Time visitante"
          value={form.away_team}
          onChange={(e) => setForm({ ...form, away_team: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 col-span-1"
          type="datetime-local"
          value={form.match_date}
          onChange={(e) => setForm({ ...form, match_date: e.target.value })}
          required
        />
        <button className="bg-primary text-white rounded p-2 font-semibold hover:opacity-90" type="submit">
          Cadastrar Jogo
        </button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {result && (
        <form onSubmit={handleResult} className="bg-yellow-50 border border-yellow-300 rounded-xl p-4 mb-6 flex gap-3 items-center">
          <span className="font-semibold">Resultado:</span>
          <input
            className="border rounded p-2 w-16 text-center"
            type="number" min={0}
            value={result.home}
            onChange={(e) => setResult({ ...result, home: e.target.value })}
            required
          />
          <span>x</span>
          <input
            className="border rounded p-2 w-16 text-center"
            type="number" min={0}
            value={result.away}
            onChange={(e) => setResult({ ...result, away: e.target.value })}
            required
          />
          <button className="bg-secondary text-white rounded p-2 font-semibold" type="submit">Confirmar</button>
          <button className="text-gray-500 underline" type="button" onClick={() => setResult(null)}>Cancelar</button>
        </form>
      )}

      <div className="grid gap-4">
        {games.map((g) => (
          <div key={g.id} className="bg-white rounded-xl shadow p-4 flex items-center justify-between">
            <div>
              <span className="font-semibold text-lg">{g.home_team}</span>
              <span className="mx-3 text-gray-400">vs</span>
              <span className="font-semibold text-lg">{g.away_team}</span>
              <div className="text-sm text-gray-500 mt-1">
                {format(new Date(g.match_date), "dd/MM/yyyy HH:mm", { locale: ptBR })}
              </div>
            </div>
            <div className="flex items-center gap-4">
              {g.status === "finished" ? (
                <span className="font-bold text-xl text-primary">
                  {g.home_score} x {g.away_score}
                </span>
              ) : (
                <button
                  className="bg-secondary text-white rounded px-3 py-1 text-sm font-semibold hover:opacity-90"
                  onClick={() => setResult({ gameId: g.id, home: "0", away: "0" })}
                >
                  Lançar Resultado
                </button>
              )}
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${g.status === "finished" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {g.status === "finished" ? "Encerrado" : "Pendente"}
              </span>
            </div>
          </div>
        ))}
        {games.length === 0 && <p className="text-gray-400">Nenhum jogo cadastrado.</p>}
      </div>
    </div>
  );
}
