"use client";
type Meta = { current_page?: number; last_page?: number; };
type Props = {
  meta?: Meta;
  onPage: (page: number) => void; // el padre hará fetch de la página
};

export default function Pagination({ meta, onPage }: Props) {
  const cp = meta?.current_page ?? 1;
  const lp = meta?.last_page ?? 1;
  if (lp <= 1) return null;

  function go(p:number){ if(p>=1 && p<=lp) onPage(p); }

  const windowPages = Array.from({length:5}, (_,i)=>i + Math.max(1, Math.min(cp-2, lp-4)));

  return (
    <div className="mt-4 flex items-center gap-2">
      <button className="btn" onClick={()=>go(cp-1)} disabled={cp===1}>«</button>
      {windowPages.map(p=>
        <button key={p} onClick={()=>go(p)}
          className={"btn " + (p===cp ? "btn-primary" : "")}>{p}</button>
      )}
      <button className="btn" onClick={()=>go(cp+1)} disabled={cp===lp}>»</button>
    </div>
  );
}
