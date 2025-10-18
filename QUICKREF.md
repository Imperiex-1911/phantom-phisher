# 🎃 Phantom Phisher - Quick Reference

## 📋 Project Status

✅ **10/10 Production Ready** - All features complete!

## 🌟 Complete Features

- ✅ AI Email Generation (Google Gemini 1.5 Flash)
- ✅ ML Phishing Classifier (scikit-learn)
- ✅ Custom Usernames on Leaderboard
- ✅ 17 Unlockable Achievements (Common → Legendary)
- ✅ 8 Sound Effects (Web Audio API)
- ✅ Chrome Extension (Gmail Protection)
- ✅ Global Leaderboard with Rankings
- ✅ Responsive Halloween UI
- ✅ Supabase Auth (Magic Links)
- ✅ PostgreSQL Database with RLS

## 🚀 Quick Deploy Commands

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "feat: complete phantom phisher app"
git remote add origin https://github.com/YOUR_USERNAME/phantom-phisher.git
git push -u origin main
```

### 2. Deploy to Vercel (Frontend)

- Go to https://vercel.com/
- Import `phantom-phisher` repo
- Root Directory: `frontend/`
- Add env vars from `frontend/.env.local`
- Deploy!

### 3. Deploy to Render (Backend)

- Go to https://render.com/
- New Web Service → Root: `backend`
- Build: `npm install && npm run build`
- Start: `npm start`
- Add env vars from `backend/.env`

### 4. Deploy to Render (ML Service)

- New Web Service → Root: `ml-service`
- Build: `pip install -r requirements.txt`
- Start: `uvicorn app:app --host 0.0.0.0 --port $PORT`
- Add `GEMINI_API_KEY` env var

## 📁 Project Structure

```
phantom-phisher/
├── frontend/          # Next.js 14 (Vercel)
├── backend/           # Express.js (Render)
├── ml-service/        # FastAPI Python (Render)
├── extension/         # Chrome Extension
├── database/          # Supabase SQL
├── README.md          # Main docs
├── DEPLOYMENT.md      # Deploy guide
└── TESTING-GUIDE.md   # Testing flow
```

## 🔑 Environment Variables

### Frontend (.env.local)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_BACKEND_URL=
```

### Backend (.env)

```
PORT=3001
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
GEMINI_API_KEY=
ML_SERVICE_URL=
```

### ML Service (.env)

```
GEMINI_API_KEY=
```

## 🌐 Service URLs (After Deployment)

- Frontend: `https://phantom-phisher-xxx.vercel.app`
- Backend: `https://phantom-phisher-backend.onrender.com`
- ML: `https://phantom-phisher-ml.onrender.com`

## 🧪 Health Check Endpoints

```bash
# Frontend
curl https://your-app.vercel.app

# Backend
curl https://your-backend.onrender.com/api/health

# ML Service
curl https://your-ml.onrender.com/health
```

## 📚 Documentation

- **README.md** - Complete project documentation
- **DEPLOYMENT.md** - Step-by-step deployment guide
- **TESTING-GUIDE.md** - How to test all features

## 🎯 Demo Flow

1. Signup with username → Magic link
2. Play game → AI generates email
3. Guess → ML analyzes
4. Unlock achievements
5. Check leaderboard → See username!
6. Install extension → Scan Gmail

## 🏆 Built for BUILD Halloween Hacks 2025

**Tech Stack**: Next.js 14 + Express + FastAPI + Chrome Extension + Supabase + Google Gemini

---

**Ready to deploy!** 🎃👻 See DEPLOYMENT.md for full guide.
