# Leela Shyavi — Portfolio

React + Vite portfolio site. Node 20+ required.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2 — GitHub + Vercel Dashboard (Recommended)

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/leela-portfolio.git
   git push -u origin main
   ```

2. Go to https://vercel.com → **Add New Project**
3. Import your GitHub repo
4. Settings to confirm:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Node.js Version**: 20.x (set in Project Settings → General)
5. Click **Deploy** ✅

## Node Version

This project requires Node >= 20.  
Vercel will pick up the `.nvmrc` (set to 20) automatically.  
You can also manually set it: Vercel Dashboard → Project → Settings → General → Node.js Version → **20.x**
