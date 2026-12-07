# Propuesta Estratégica 3D para Eduardo — Johelo Studio

Presentación web interactiva (plan de acción, estrategia multired, demo de landing page con modelo 3D interactivo de Maceta Monstera Posavasos, anexo de pauta futura y cotizador interactivo con envío directo a WhatsApp).

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
```

## Subir a GitHub y desplegar en Vercel

```bash
git init
git add .
git commit -m "Presentacion comercial Johelo Studio para Eduardo"
git branch -M main
git remote add origin <URL-DE-TU-REPO-EN-GITHUB>
git push -u origin main
```

Luego en [vercel.com](https://vercel.com): **Add New Project → Import Git Repository → Deploy** (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
