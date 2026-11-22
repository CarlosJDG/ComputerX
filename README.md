# ComputerX

Tienda web de tecnología — **Transformando tu vida digital**.

Pedidos por WhatsApp (sin pasarela de tarjetas día 1). Stack: Next.js 15, React 19, TypeScript, Tailwind, stubs Supabase, Vercel. APK Android con Capacitor (WebView → https://computer-x.vercel.app).

## Desarrollo

```bash
npm install
npm run seed:catalog   # regenera catálogo desde INSUMOS/
npm run dev
```

Variables opcionales: copia `.env.example` → `.env.local`.

## Scripts

| Comando | Uso |
|---------|-----|
| `npm run dev` | Servidor local |
| `npm run build` | Build de producción |
| `npm run seed:catalog` | Excel + fotos → JSON + `public/products` |
| `npm run cap:sync` | Sincroniza Capacitor → `android/` (URL Vercel) |
| `npm run apk:debug` | Genera APK de prueba (requiere Android SDK) |
| `npm run cap:open` | Abre el proyecto en Android Studio |

## APK Android

El APK es un contenedor que abre la tienda en vivo. Guía: ver docs del Project (`android-probar-y-publicar.md`).

```bash
npm run cap:sync
npm run apk:debug
```

Salida: `android/app/build/outputs/apk/debug/app-debug.apk`

## Documentación

- [Plan de producto](./docs/computerx-plan.md)
- Esquema DB: [`supabase/schema.sql`](./supabase/schema.sql)

## Contacto marca

- Instagram: [@Computerxcol](https://instagram.com/Computerxcol)
- Facebook: [ComputerXcol](https://www.facebook.com/ComputerXcol)
- WhatsApp: @ComputerX 3159307284 / @ComputerX2 3332305860
