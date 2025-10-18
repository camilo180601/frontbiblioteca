"use client";
import useSWR from "swr";
import { fetcher, apiPost, apiDelete } from "@/lib/api";
import { useState } from "react";
import AuthorEditor from "@/components/AuthorEditor";
import type { Author } from "@/lib/types";

export default function AuthorsPage() {
  const { data, mutate, isLoading, error } = useSWR("/api/authors", fetcher);
  const [quickName, setQuickName] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Author | null>(null);

  async function onCreateQuick(e: React.FormEvent) {
    e.preventDefault();
    await apiPost("/api/authors", { name: quickName });
    setQuickName("");
    mutate();
  }

  async function onDelete(id: number) {
    if (!confirm("¿Eliminar autor?")) return;
    try {
      await apiDelete(`/api/authors/${id}`);
      mutate();
    } catch (e: any) {
      alert(e?.message || "No se pudo eliminar el autor");
    }
  }

  function openCreate() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(a: Author) {
    setEditing(a);
    setOpen(true);
  }

  const authors: Author[] = (Array.isArray(data) ? data : data?.data) ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Autores</h2>
        <div className="flex gap-2">
          <button className="btn" onClick={openCreate}>Crear autor</button>
        </div>
      </div>

      <div className="card">
        {isLoading && <p>Cargando...</p>}
        {error && <p className="text-red-600">Error cargando autores</p>}

        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th className="text-right"></th>
            </tr>
          </thead>
          <tbody>
            {authors.map((a) => (
              <tr key={a.id}>
                <td>{a.name}</td>
                <td className="text-right flex gap-2 justify-end">
                  <button className="btn" onClick={() => openEdit(a)}>Editar</button>
                  <button className="btn" onClick={() => onDelete(a.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {!authors.length && !isLoading && (
              <tr>
                <td colSpan={2} className="py-6 text-center text-gray-500">
                  No hay autores todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AuthorEditor
        open={open}
        onClose={() => setOpen(false)}
        onSaved={() => mutate()}
        author={editing}
      />
    </div>
  );
}
