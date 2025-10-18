"use client";
import { useEffect, useState } from "react";
import Modal from "@/components/Modal";
import type { Author } from "@/lib/types";
import { apiPost, apiPut } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;  // llama mutate() en el padre
  author?: Author | null;
};

export default function AuthorEditor({ open, onClose, onSaved, author }: Props) {
  const isEdit = !!author;
  const [name, setName] = useState("");

  useEffect(() => {
    setName(author?.name ?? "");
  }, [author]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isEdit && author) {
      await apiPut(`/api/authors/${author.id}`, { name });
    } else {
      await apiPost("/api/authors", { name });
    }
    onSaved();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Editar autor" : "Crear autor"}>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          className="input"
          placeholder="Nombre del autor"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary">{isEdit ? "Guardar" : "Crear"}</button>
        </div>
      </form>
    </Modal>
  );
}
