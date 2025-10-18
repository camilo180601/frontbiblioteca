"use client";
import useSWR from "swr";
import { fetcher } from "@/lib/api";

export default function Page(){
  const { data, error, isLoading } = useSWR("/api/stats/overview", fetcher);
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Resumen</h2>
        {isLoading && <p>Cargando...</p>}
        {error && <p className="text-red-600">Error</p>}
        {data && (
          <ul className="grid grid-cols-2 gap-3">
            <li className="card"><div className="text-3xl font-bold">{data.books_total}</div><div className="text-xs text-gray-500">Libros</div></li>
            <li className="card"><div className="text-3xl font-bold">{data.books_available}</div><div className="text-xs text-gray-500">Disponibles</div></li>
            <li className="card"><div className="text-3xl font-bold">{data.members_total}</div><div className="text-xs text-gray-500">Miembros</div></li>
            <li className="card"><div className="text-3xl font-bold">{data.loans_active}</div><div className="text-xs text-gray-500">Préstamos activos</div></li>
          </ul>
        )}
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-3">Libros más prestados</h2>
        <TopBooks />
      </div>
    </div>
  );
}

function TopBooks(){
  const { data, error, isLoading } = useSWR("/api/stats/top-books", fetcher);
  if (isLoading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-600">Error</p>;
  return (
    <table className="table">
      <thead><tr><th>Título</th><th>Autor</th><th className="text-right">Préstamos</th></tr></thead>
      <tbody>
        {data?.map((r:any)=>(
          <tr key={r.book_id}>
            <td>{r.title}</td>
            <td className="text-gray-600">{r.author}</td>
            <td className="text-right">{r.times}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
