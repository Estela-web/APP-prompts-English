# Despliegue rápido en Vercel (Vite)

## Requisitos
- Cuenta en Vercel
- Cuenta en GitHub
- Node 18+ instalado (si vas a probar en local)

## 1) Probar en local (opcional)
```bash
npm install
npm run dev
```
Abre el enlace local que te muestre la terminal.

## 2) Subir a GitHub
- Crea un repositorio nuevo.
- Sube **todos** los archivos de esta carpeta.
- **No subas** claves al repo. Las variables van en Vercel → Settings → Environment Variables.

## 3) Configurar Vercel
- Vercel → Add New Project → Import Git Repository (elige tu repo).
- Variables (Settings → Environment Variables):
  - `VITE_GEMINI_API_KEY` = tu clave de Google AI
- Build Command: `npm run build`
- Output Directory: `dist`
- Deploy

Listo. Tendrás una URL pública con selector ES/EN y i18n funcionando.