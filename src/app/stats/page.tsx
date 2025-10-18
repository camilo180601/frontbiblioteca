"use client";
import useSWR from "swr";
import { fetcher } from "@/lib/api";

export default function StatsPage() {
  const { data, isLoading, error } = useSWR("/api/stats/overdues", fetcher);

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-3">Atrasos</h2>
      {isLoading && <p>Cargando...</p>}
      {error && <p className="text-red-600">Error cargando estadísticas</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Libro</th>
            <th>Miembro</th>
            <th>Días de atraso</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((r: any) => (
            <tr key={r.loan_id}>
              <td>{r.book}</td>
              <td>{r.member}</td>
              <td>{r.days_late}</td>
            </tr>
          ))}
          {!data?.length && !isLoading && (
            <tr>
              <td colSpan={3} className="py-6 text-center text-gray-500">
                No hay préstamos en atraso.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
