"use client";
import useSWR from "swr";
import { fetcher, apiDelete } from "@/lib/api";
import { useState } from "react";
import MemberEditor from "@/components/MemberEditor";
import Pagination from "@/components/Pagination";
import type { Member } from "@/lib/types";

export default function MembersPage(){
  const [page, setPage] = useState(1);
  const { data, mutate, isLoading, error } = useSWR(`/api/members?page=${page}`, fetcher);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Member|null>(null);

  function openCreate(){ setEditing(null); setOpen(true); }
  function openEdit(member:Member){ setEditing(member); setOpen(true); }

  async function onDelete(id:number){
    if(!confirm("¿Eliminar miembro?")) return;
    await apiDelete(`/api/members/${id}`);
    mutate();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Miembros</h2>
        <button className="btn btn-primary" onClick={openCreate}>Nuevo miembro</button>
      </div>

      <div className="card">
        {isLoading && <p>Cargando...</p>}
        {error && <p className="text-red-600">Error cargando miembros</p>}

        <table className="table">
          <thead><tr><th>Nombre</th><th>Email</th><th>Documento</th><th></th></tr></thead>
          <tbody>
            {data?.data?.map((m:any)=>(
              <tr key={m.id}>
                <td>{m.full_name}</td>
                <td className="text-gray-600">{m.email}</td>
                <td>{m.document ?? "-"}</td>
                <td className="text-right flex gap-2 justify-end">
                  <button className="btn" onClick={()=>openEdit(m)}>Editar</button>
                  <button className="btn" onClick={()=>onDelete(m.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {!data?.data?.length && !isLoading && (
              <tr><td colSpan={4} className="py-6 text-center text-gray-500">No hay miembros.</td></tr>
            )}
          </tbody>
        </table>

        <Pagination meta={data?.meta} onPage={setPage}/>
      </div>

      <MemberEditor
        open={open}
        onClose={()=>setOpen(false)}
        onSaved={()=>mutate()}
        member={editing}
      />
    </div>
  );
}
