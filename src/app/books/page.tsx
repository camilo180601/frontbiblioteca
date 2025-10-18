"use client";
import useSWR from "swr";
import { fetcher, apiDelete } from "@/lib/api";
import { useState } from "react";
import BookEditor from "@/components/BookEditor";
import Pagination from "@/components/Pagination";
import type { Book } from "@/lib/types";

export default function BooksPage(){
  const [page, setPage] = useState(1);
  const { data, mutate, isLoading, error } = useSWR(`/api/books?page=${page}`, fetcher);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Book|null>(null);

  function openCreate(){ setEditing(null); setOpen(true); }
  function openEdit(book:Book){ setEditing(book); setOpen(true); }

  async function onDelete(id:number){
    if(!confirm("¿Eliminar libro?")) return;
    const { apiDelete } = await import("@/lib/api");
    await apiDelete(`/api/books/${id}`);
    mutate();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Libros</h2>
        <button className="btn btn-primary" onClick={openCreate}>Nuevo libro</button>
      </div>

      <div className="card">
        {isLoading && <p>Cargando...</p>}
        {error && <p className="text-red-600">Error cargando libros</p>}

        <table className="table">
          <thead>
            <tr><th>Título</th><th>Autor</th><th>Género</th><th>Disp.</th><th></th></tr>
          </thead>
          <tbody>
            {data?.data?.map((b: any)=>(
              <tr key={b.id}>
                <td>{b.title}</td>
                <td className="text-gray-600">{b.author?.name ?? b.author_name ?? "-"}</td>
                <td>{b.genre ?? "-"}</td>
                <td><span className={"badge " + (b.available>0?"badge-green":"badge-yellow")}>{b.available}</span></td>
                <td className="text-right flex gap-2 justify-end">
                  <button className="btn" onClick={()=>openEdit(b)}>Editar</button>
                  <button className="btn" onClick={()=>onDelete(b.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {!data?.data?.length && !isLoading && (
              <tr><td colSpan={5} className="py-6 text-center text-gray-500">No hay libros.</td></tr>
            )}
          </tbody>
        </table>

        <Pagination meta={data?.meta} onPage={setPage}/>
      </div>

      <BookEditor
        open={open}
        onClose={()=>setOpen(false)}
        onSaved={()=>mutate()}
        book={editing}
      />
    </div>
  );
}
