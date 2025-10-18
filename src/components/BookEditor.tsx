"use client";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import type { Book, Author } from "@/lib/types";
import { apiPost, apiPut } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;      // llama mutate() en el padre
  book?: Book | null;       // si viene -> editar; si no -> crear
};

export default function BookEditor({ open, onClose, onSaved, book }: Props) {
  const isEdit = !!book;
  const [form, setForm] = useState({ title:"", author_id:"", genre:"", stock:1 });
  const [authors, setAuthors] = useState<Author[]>([]);

  useEffect(() => {
    if (open) {
      (async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/authors`);
        const json = await res.json();
        setAuthors(json.data ?? json);
      })();
    }
  }, [open]);

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title ?? "",
        author_id: String(book.author_id ?? book.author?.id ?? ""),
        genre: book.genre ?? "",
        stock: Number(book.stock ?? 1),
      });
    } else {
      setForm({ title:"", author_id:"", genre:"", stock:1 });
    }
  }, [book]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isEdit && book) {
      await apiPut(`/api/books/${book.id}`, { ...form, stock: Number(form.stock) });
    } else {
      await apiPost("/api/books", { ...form, stock: Number(form.stock) });
    }
    onSaved();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Editar libro" : "Crear libro"}>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Título" required
          value={form.title} onChange={e=>setForm(f=>({...f, title:e.target.value}))} />
        <select className="select" required value={form.author_id}
          onChange={e=>setForm(f=>({...f, author_id:e.target.value}))}>
          <option value="">Selecciona autor</option>
          {authors.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <input className="input" placeholder="Género"
          value={form.genre} onChange={e=>setForm(f=>({...f, genre:e.target.value}))}/>
        <input className="input" type="number" min={1} placeholder="Stock"
          value={form.stock} onChange={e=>setForm(f=>({...f, stock:Number(e.target.value)}))}/>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary">{isEdit ? "Guardar" : "Crear"}</button>
        </div>
      </form>
    </Modal>
  );
}
