import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api",
});

export default api;

export interface Bettor {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Game {
  id: string;
  home_team: string;
  away_team: string;
  match_date: string;
  home_score: number | null;
  away_score: number | null;
  status: "pending" | "finished";
  created_at: string;
}

export interface Bet {
  id: string;
  bettor_id: string;
  game_id: string;
  home_score: number;
  away_score: number;
  points: number;
  created_at: string;
}

export interface RankingEntry {
  position: number;
  bettor_id: string;
  bettor_name: string;
  bet_home: number;
  bet_away: number;
  points: number;
}

export interface OverallRankingEntry {
  position: number;
  bettor_id: string;
  bettor_name: string;
  total_points: number;
}
