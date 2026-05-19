import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-primary mb-4">PriscilinhaBET</h1>
      <p className="text-gray-600 mb-10 text-lg">Faça suas apostas e dispute o ranking com seus amigos!</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
        {[
          { href: "/games", label: "Jogos", icon: "⚽" },
          { href: "/bettors", label: "Apostadores", icon: "👥" },
          { href: "/bets", label: "Apostas", icon: "📋" },
          { href: "/ranking", label: "Ranking", icon: "🏆" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition flex flex-col items-center gap-2"
          >
            <span className="text-4xl">{item.icon}</span>
            <span className="font-semibold text-primary">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
