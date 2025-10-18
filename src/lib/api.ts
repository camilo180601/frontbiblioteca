const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const fetcher = async (path: string) => {
  const res = await fetch(API + path, { cache: "no-store" });
  if (!res.ok) throw new Error("Network error");
  return res.json();
};

export const apiPost = async (path: string, body: any) => {
  const res = await fetch(API + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const apiPut = async (path: string, body: any) => {
  const res = await fetch(API + path, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
};

export const apiDelete = async (path: string) => {
  const res = await fetch(API + path, { method: "DELETE", headers: { "Accept": "application/json" } });
  if (!res.ok) throw new Error(await res.text());
  try { return await res.json(); } catch { return true; }
};
