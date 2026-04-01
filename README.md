# ATRAIC Club Member Registry

Static React + Vite site for ATRAIC members.

## Local Development

```bash
npm install
npm run dev
```

If the default port is busy, run:

```bash
npm run dev -- --host 0.0.0.0 --port 5174
```

## Production Build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/`.

## Deploy To Vercel

This repository includes `vercel.json`.

1. Import the project in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.

Or deploy with CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Deploy To Netlify

This repository includes `netlify.toml`.

1. Import the repository in Netlify.
2. Netlify auto-detects:
   - Build command: `npm run build`
   - Publish directory: `dist`

Or deploy with CLI:

```bash
npm i -g netlify-cli
netlify deploy
netlify deploy --prod
```
