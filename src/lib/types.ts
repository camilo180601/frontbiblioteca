export type Author = { id: number; name: string; };
export type Book = {
  id: number; title: string; author_id: number;
  genre?: string | null; stock: number; available: number;
  author?: Author;
};
export type Member = { id:number; full_name:string; email:string; document?:string|null };
