import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Biblioteca | Frontend",
  description: "Next.js + React 19 consumiendo API Laravel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b">
          <nav className="container flex items-center justify-between py-4">
            <div className="font-semibold">📚 Biblioteca</div>
            <ul className="flex gap-4 text-sm">
              <li><Link href="/" className="hover:underline">Dashboard</Link></li>
              <li><Link href="/books" className="hover:underline">Libros</Link></li>
              <li><Link href="/authors" className="hover:underline">Autores</Link></li>
              <li><Link href="/members" className="hover:underline">Miembros</Link></li>
              <li><Link href="/loans" className="hover:underline">Préstamos</Link></li>
              <li><Link href="/stats" className="hover:underline">Estadísticas</Link></li>
            </ul>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
      </body>
    </html>
  );
}
