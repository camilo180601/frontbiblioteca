
# Biblioteca – Frontend (Next.js 15 + React 19 + Tailwind 4)

**Autor:** Camilo López

Frontend administrativo para la API de Biblioteca (Laravel 11). Implementa panel para **Autores, Libros, Miembros, Préstamos y Estadísticas** usando **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** y **SWR**.

---

## 🚀 Requisitos
- Node.js **18.18+** o **20+**
- NPM o PNPM o Yarn
- Backend Laravel corriendo (por defecto en `http://localhost:8000`)

---

## ⚙️ Instalación y arranque
```bash
git clone <repo-url>
npm install
cp .env.example .env.local
# Edita la URL del backend si es necesario
# .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000

npm run dev
# http://localhost:3000
```
> Si estás usando Turbopack, tus scripts pueden ser `next dev --turbopack` y `next build --turbopack` (ya configurados en package.json).

---

## 🔧 Configuración de entorno
Archivo **`.env.local`**:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```
---

## 📁 Estructura del proyecto
```
src/
 ├─ app/                # App Router (Next 15)
 │   ├─ authors/        # CRUD autores
 │   ├─ books/          # CRUD libros
 │   ├─ members/        # CRUD miembros
 │   ├─ loans/          # Crear / devolver préstamos
 │   ├─ stats/          # Atrasos y overview
 │   ├─ layout.tsx
 │   └─ page.tsx        # dashboard
 ├─ components/         # UI reutilizable (modales, editores, paginación)
 │   ├─ Modal.tsx
 │   ├─ AuthorEditor.tsx
 │   ├─ BookEditor.tsx
 │   ├─ MemberEditor.tsx
 │   └─ Pagination.tsx
 └─ lib/
     ├─ api.ts          # helper fetch (GET/POST/PUT/DELETE)
     └─ types.ts        # tipos TS
```
- **Tailwind v4**: `app/globals.css` con `@import "tailwindcss";` y utilidades personalizadas (`.card`, `.btn`, etc.).
- **SWR** para data fetching y revalidación.

---

## 🧩 Rutas principales (frontend)
- `/` Dashboard (overview + top books)
- `/authors` Autores (crear/listar/editar/eliminar)
- `/books` Libros (crear/listar/editar/eliminar)
- `/members` Miembros (crear/listar/editar/eliminar)
- `/loans` Préstamos (crear + devolver)
- `/stats` Estadísticas (atrasos)

---

## 🔌 Consumo de API
Helpers en `src/lib/api.ts`:
```ts
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const fetcher = async (path: string) => { /* GET */ };
export const apiPost = async (path: string, body: any) => { /* POST */ };
export const apiPut = async (path: string, body: any) => { /* PUT */ };
export const apiDelete = async (path: string) => { /* DELETE */ };
```
- Endpoints esperados en Laravel:
  - `/api/authors`, `/api/books`, `/api/members`, `/api/loans`, `/api/stats/*`
- El frontend soporta respuestas tanto **planas** como **Resource/Collection** (`{ data: [...] }`).

---

## 🧪 Comandos útiles
```bash
npm run dev      # desarrollo (Turbopack si está en package.json)
npm run build    # build de producción
npm start        # servidor de producción
npm run lint     # linting
```
- Para **produção**: asegúrate de configurar `NEXT_PUBLIC_API_URL` al dominio/URL real del backend.

---

## 🛟 Solución de problemas
- **CORS bloqueado**: revisa `config/cors.php` en Laravel y el valor de `FRONTEND_URL` o la lista `allowed_origins`.
- **404 en API**: confirma que la URL del backend sea correcta en `.env.local` y que la API tenga prefijo `/api`.
- **Errores de validación** (422): el helper ya muestra el texto bruto del backend. Verifica campos requeridos (por ejemplo `name`, `title`, etc.).
- **Paginación**: si usas `paginate()` en Laravel, la página espera `{ data, meta }`. Ajusta el front si tu API es plana.

---

## ✨ Créditos
Desarrollado por **Camilo López** – Frontend para la prueba técnica **Biblioteca** (stack: Laravel + Next.js).

---

## 📄 Licencia
Uso interno para evaluación técnica/educativa.
