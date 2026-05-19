"use client";
import { useEffect, useState } from "react";
import api, { Bettor } from "@/lib/api";

export default function BettorsPage() {
  const [bettors, setBettors] = useState<Bettor[]>([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  const load = async () => {
    const res = await api.get<Bettor[]>("/bettors");
    setBettors(res.data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/bettors", form);
      setForm({ name: "", email: "" });
      load();
    } catch (err: any) {
      setError(err.response?.data?.detail ?? "Erro ao cadastrar apostador");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remover apostador?")) return;
    await api.delete(`/bettors/${id}`);
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Apostadores</h1>

      <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 mb-8 flex gap-3 flex-wrap">
        <input
          className="border rounded p-2 flex-1 min-w-40"
          placeholder="Nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="border rounded p-2 flex-1 min-w-48"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <button className="bg-primary text-white rounded px-4 py-2 font-semibold hover:opacity-90" type="submit">
          Cadastrar
        </button>
      </form>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">Email</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {bettors.map((b) => (
              <tr key={b.id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{b.name}</td>
                <td className="p-3 text-gray-500">{b.email}</td>
                <td className="p-3 text-right">
                  <button
                    className="text-red-500 hover:underline text-sm"
                    onClick={() => handleDelete(b.id)}
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
            {bettors.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-gray-400 text-center">Nenhum apostador cadastrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
