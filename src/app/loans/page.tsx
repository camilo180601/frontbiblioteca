"use client";
import useSWR from "swr";
import { fetcher, apiPost } from "@/lib/api";
import { useState, useEffect } from "react";

export default function LoansPage() {
  const { data, mutate, isLoading, error } = useSWR("/api/loans", fetcher);
  const [books, setBooks] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [form, setForm] = useState({ book_id: "", member_id: "", days: 7 });

  useEffect(() => {
    // Cargar listas de libros y miembros al montar
    (async () => {
      try {
        const [b, m] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/books`).then((r) => r.json()),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/members`).then((r) => r.json()),
        ]);
        setBooks(b.data ?? b);
        setMembers(m.data ?? m);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    await apiPost("/api/loans", { ...form, days: Number(form.days) });
    (e.target as HTMLFormElement).reset();
    setForm({ book_id: "", member_id: "", days: 7 });
    mutate();
  }

  async function onReturn(loanId: number) {
    await apiPost("/api/loans/return", { loan_id: loanId });
    mutate();
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Formulario */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Crear préstamo</h2>
        <form onSubmit={onCreate} className="space-y-3">
          <select
            className="select"
            required
            onChange={(e) => setForm((f) => ({ ...f, book_id: e.target.value }))}
            value={form.book_id}
          >
            <option value="">Selecciona libro</option>
            {books?.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>

          <select
            className="select"
            required
            onChange={(e) => setForm((f) => ({ ...f, member_id: e.target.value }))}
            value={form.member_id}
          >
            <option value="">Selecciona miembro</option>
            {members?.map((m) => (
              <option key={m.id} value={m.id}>
                {m.full_name}
              </option>
            ))}
          </select>

          <input
            className="input"
            type="number"
            min={1}
            max={30}
            value={form.days}
            onChange={(e) => setForm((f) => ({ ...f, days: Number(e.target.value) }))}
          />

          <button className="btn btn-primary" type="submit">
            Prestar
          </button>
        </form>
      </div>

      {/* Tabla */}
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Préstamos</h2>
        {isLoading && <p>Cargando...</p>}
        {error && <p className="text-red-600">Error cargando préstamos</p>}
        <table className="table">
          <thead>
            <tr>
              <th>Libro</th>
              <th>Miembro</th>
              <th>Estado</th>
              <th>Vence</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.map((l: any) => (
              <tr key={l.id}>
                <td>{l.book?.title ?? "-"}</td>
                <td>{l.member?.full_name ?? "-"}</td>
                <td>{l.status}</td>
                <td>{l.due_at ? new Date(l.due_at).toLocaleDateString() : "-"}</td>
                <td className="text-right">
                  {l.status === "active" && (
                    <button className="btn" onClick={() => onReturn(l.id)}>
                      Devolver
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
