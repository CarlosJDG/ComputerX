# ComputerX — Plan (resumen)

Plan completo: ver también el store del Project en `docs/computerx-plan.md` (ruta de agente).

## Stack

Next.js 15 + React 19 + TypeScript + Tailwind · Supabase (stubs) · Vercel · Capacitor Android (fase posterior).

## Catálogo

- Fuente: `INSUMOS/PRODUCTOS COMPUTERX.xlsx` → `npm run seed:catalog` → `src/data/products.json`
- Fotos: `INSUMOS/FOTOS/{COD}.*` → `public/products/`
- **190 productos**, 188 con foto (faltan COD 70 y 85)
- `PRODUCTOS PARA VENDER.rar` = duplicado de Excel + fotos (no aporta datos nuevos)

## MVP rutas

`/` · `/catalogo` · `/producto/[slug]` · `/carrito` (checkout WhatsApp + medios de pago)

## Marca

Navy/negro, cian `#00e5ff`, glow púrpura · Logo X + COMPUTERX · Slogan *Transformando tu vida digital* · IG `@Computerxcol` · FB ComputerX · WA @ComputerX 3159307284 / @ComputerX2 3332305860

## Pendiente

Credenciales Supabase, datos exactos de llaves/Nequi/cuentas, fotos 70/85, Capacitor (T-3).
