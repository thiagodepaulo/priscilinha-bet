"use client";
import { useEffect, useState } from "react";
import api, { Game, OverallRankingEntry, RankingEntry } from "@/lib/api";

export default function RankingPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<string>("overall");
  const [gameRanking, setGameRanking] = useState<RankingEntry[]>([]);
  const [overall, setOverall] = useState<OverallRankingEntry[]>([]);

  useEffect(() => {
    api.get<Game[]>("/games").then((r) => setGames(r.data));
    api.get<OverallRankingEntry[]>("/ranking/overall").then((r) => setOverall(r.data));
  }, []);

  useEffect(() => {
    if (selectedGame === "overall") return;
    api.get<RankingEntry[]>(`/ranking/game/${selectedGame}`).then((r) => setGameRanking(r.data));
  }, [selectedGame]);

  const medalColor = (pos: number) =>
    pos === 1 ? "text-yellow-500" : pos === 2 ? "text-gray-400" : pos === 3 ? "text-amber-600" : "text-gray-600";

  const finishedGames = games.filter((g) => g.status === "finished");

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Ranking</h1>

      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          className={`px-4 py-2 rounded-full font-semibold border transition ${selectedGame === "overall" ? "bg-primary text-white border-primary" : "bg-white border-gray-300 hover:border-primary"}`}
          onClick={() => setSelectedGame("overall")}
        >
          Geral
        </button>
        {finishedGames.map((g) => (
          <button
            key={g.id}
            className={`px-4 py-2 rounded-full font-semibold border transition ${selectedGame === g.id ? "bg-primary text-white border-primary" : "bg-white border-gray-300 hover:border-primary"}`}
            onClick={() => setSelectedGame(g.id)}
          >
            {g.home_team} x {g.away_team}
          </button>
        ))}
      </div>

      {selectedGame === "overall" ? (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Pos</th>
                <th className="p-3">Apostador</th>
                <th className="p-3 text-center">Total de Pontos</th>
              </tr>
            </thead>
            <tbody>
              {overall.map((entry) => (
                <tr key={entry.bettor_id} className="border-t hover:bg-gray-50">
                  <td className={`p-3 font-bold text-lg ${medalColor(entry.position)}`}>#{entry.position}</td>
                  <td className="p-3 font-medium">{entry.bettor_name}</td>
                  <td className="p-3 text-center font-bold text-primary text-lg">{entry.total_points}</td>
                </tr>
              ))}
              {overall.length === 0 && (
                <tr><td colSpan={3} className="p-4 text-gray-400 text-center">Nenhuma pontuação ainda.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Pos</th>
                <th className="p-3">Apostador</th>
                <th className="p-3 text-center">Palpite</th>
                <th className="p-3 text-center">Pontos</th>
              </tr>
            </thead>
            <tbody>
              {gameRanking.map((entry) => (
                <tr key={entry.bettor_id} className="border-t hover:bg-gray-50">
                  <td className={`p-3 font-bold text-lg ${medalColor(entry.position)}`}>#{entry.position}</td>
                  <td className="p-3 font-medium">{entry.bettor_name}</td>
                  <td className="p-3 text-center font-mono">{entry.bet_home} x {entry.bet_away}</td>
                  <td className="p-3 text-center">
                    <span className={`font-bold text-lg ${entry.points === 3 ? "text-green-600" : entry.points === 1 ? "text-yellow-600" : "text-gray-400"}`}>
                      {entry.points} pts
                    </span>
                  </td>
                </tr>
              ))}
              {gameRanking.length === 0 && (
                <tr><td colSpan={4} className="p-4 text-gray-400 text-center">Nenhuma aposta neste jogo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
