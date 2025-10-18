"use client";
import { useEffect, useState } from "react";
import Modal from "./Modal";
import type { Member } from "@/lib/types";
import { apiPost, apiPut } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  member?: Member | null;
};

export default function MemberEditor({ open, onClose, onSaved, member }: Props) {
  const isEdit = !!member;
  const [form, setForm] = useState({ full_name:"", email:"", document:"" });

  useEffect(() => {
    if (member) {
      setForm({
        full_name: member.full_name,
        email: member.email,
        document: member.document ?? "",
      });
    } else {
      setForm({ full_name:"", email:"", document:"" });
    }
  }, [member]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isEdit && member) {
      await apiPut(`/api/members/${member.id}`, form);
    } else {
      await apiPost("/api/members", form);
    }
    onSaved();
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Editar miembro" : "Crear miembro"}>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Nombre completo" required
          value={form.full_name} onChange={e=>setForm(f=>({...f, full_name:e.target.value}))}/>
        <input className="input" placeholder="Email" type="email" required
          value={form.email} onChange={e=>setForm(f=>({...f, email:e.target.value}))}/>
        <input className="input" placeholder="Documento"
          value={form.document} onChange={e=>setForm(f=>({...f, document:e.target.value}))}/>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary">{isEdit ? "Guardar" : "Crear"}</button>
        </div>
      </form>
    </Modal>
  );
}
