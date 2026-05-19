import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PriscilinhaBET",
  description: "Sistema de bolão da Copa do Mundo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <nav className="bg-primary text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-3 flex gap-6 items-center">
            <span className="font-bold text-lg">PriscilinhaBET</span>
            <Link href="/" className="hover:underline">Inicio</Link>
            <Link href="/games" className="hover:underline">Jogos</Link>
            <Link href="/bettors" className="hover:underline">Apostadores</Link>
            <Link href="/bets" className="hover:underline">Apostas</Link>
            <Link href="/ranking" className="hover:underline">Ranking</Link>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
