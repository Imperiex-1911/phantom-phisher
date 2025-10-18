# 🚀 Complete Deployment Guide

## Quick Links

- **GitHub**: Upload your code
- **Vercel**: Deploy frontend (Next.js)
- **Render**: Deploy backend + ML service
- **Chrome Web Store**: Publish extension (optional)

---

## 📋 Pre-Deployment Checklist

- [ ] All services run locally without errors
- [ ] Database schema applied in Supabase
- [ ] Environment variables configured
- [ ] `.gitignore` includes `.env` files
- [ ] Tested full user flow (signup → play → leaderboard)
- [ ] Chrome extension scans Gmail successfully

---

## Step 1: Push to GitHub

### Create Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `phantom-phisher`
3. **Description**: `AI-Powered Phishing Detection Game + Chrome Extension for BUILD Halloween Hacks 2025`
4. **Visibility**: Public
5. **Don't** initialize with README (you already have one)
6. Click **"Create repository"**

### Push Your Code

```bash
cd c:\Spooky\phantom-phisher

# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "feat: complete phantom phisher with AI, ML, Chrome extension, and username feature"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/phantom-phisher.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Verify Upload

Go to `https://github.com/YOUR_USERNAME/phantom-phisher` and verify all files are there!

---

## Step 2: Deploy Frontend to Vercel

### Sign Up / Login

1. Go to https://vercel.com/
2. Click **"Sign Up"** → Choose **"Continue with GitHub"**
3. Authorize Vercel to access your repositories

### Deploy Project

1. Click **"Add New..."** → **"Project"**
2. **Import Git Repository**:

   - Find `phantom-phisher` in the list
   - Click **"Import"**

3. **Configure Project**:

   ```
   Framework Preset: Next.js (auto-detected)
   Root Directory: frontend
   Build Command: npm run build (default)
   Output Directory: .next (default)
   Install Command: npm install (default)
   ```

4. **Environment Variables** - Click "Add" for each:

   ```
   NEXT_PUBLIC_SUPABASE_URL
   Value: https://xxxxxxxxxxxxx.supabase.co

   NEXT_PUBLIC_SUPABASE_ANON_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

   NEXT_PUBLIC_BACKEND_URL
   Value: (Leave empty for now, will update later)
   ```

5. Click **"Deploy"**

### Wait for Deployment

- Takes 2-3 minutes
- Watch build logs
- When done, you'll see: 🎉 **"Congratulations!"**

### Get Your URL

- Frontend URL: `https://phantom-phisher-xxx.vercel.app`
- Copy this URL, you'll need it!

---

## Step 3: Deploy Backend to Render

### Sign Up / Login

1. Go to https://render.com/
2. Click **"Get Started for Free"**
3. Sign up with **GitHub**
4. Authorize Render

### Create Web Service

1. Click **"New +"** → **"Web Service"**
2. **Connect GitHub repository**: Select `phantom-phisher`
3. **Configure**:

   ```
   Name: phantom-phisher-backend
   Region: Oregon (US West) or closest to you
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   Instance Type: Free
   ```

4. **Environment Variables** - Click "Add Environment Variable":

   ```
   PORT
   Value: 3001

   SUPABASE_URL
   Value: https://xxxxxxxxxxxxx.supabase.co

   SUPABASE_SERVICE_ROLE_KEY
   Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (service_role key!)

   GEMINI_API_KEY
   Value: AIzaSy... (from Google AI Studio)

   ML_SERVICE_URL
   Value: (Leave empty, will update after ML service is deployed)
   ```

5. Click **"Create Web Service"**

### Wait for Deployment

- Takes 3-5 minutes
- Render builds and deploys
- Status turns **green** when ready

### Get Your Backend URL

- Backend URL: `https://phantom-phisher-backend.onrender.com`
- Test it: `https://phantom-phisher-backend.onrender.com/api/health`

### Update Frontend with Backend URL

1. Go back to **Vercel Dashboard**
2. Select your project → **Settings** → **Environment Variables**
3. Edit `NEXT_PUBLIC_BACKEND_URL`
4. Set value to: `https://phantom-phisher-backend.onrender.com`
5. Click **"Save"**
6. Go to **Deployments** tab → Click **"Redeploy"** on latest deployment

---

## Step 4: Deploy ML Service to Render

### Create Another Web Service

1. In Render dashboard, click **"New +"** → **"Web Service"**
2. **Connect same GitHub repository**: `phantom-phisher`
3. **Configure**:

   ```
   Name: phantom-phisher-ml
   Region: Same as backend (Oregon)
   Branch: main
   Root Directory: ml-service
   Runtime: Python 3
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn app:app --host 0.0.0.0 --port $PORT
   Instance Type: Free
   ```

4. **Environment Variables**:

   ```
   GEMINI_API_KEY
   Value: AIzaSy... (same as backend)
   ```

5. Click **"Create Web Service"**

### Wait for Deployment

- Takes 5-7 minutes (Python takes longer)
- Watch build logs
- Status turns **green** when ready

### Get ML Service URL

- ML Service URL: `https://phantom-phisher-ml.onrender.com`
- Test it: `https://phantom-phisher-ml.onrender.com/health`

### Update Backend with ML Service URL

1. Go to **Render Dashboard** → **Backend Service**
2. Click **"Environment"** in left sidebar
3. Find `ML_SERVICE_URL`
4. Edit value to: `https://phantom-phisher-ml.onrender.com`
5. Click **"Save Changes"**
6. Service will auto-redeploy (2-3 minutes)

---

## Step 5: Update Chrome Extension URLs

### Edit Extension Code

Open `c:\Spooky\phantom-phisher\extension\content.js`

Find these lines (around line 5-6):

```javascript
const BACKEND_URL = "http://localhost:3001";
const ML_SERVICE_URL = "http://localhost:8000";
```

Change to your production URLs:

```javascript
const BACKEND_URL = "https://phantom-phisher-backend.onrender.com";
const ML_SERVICE_URL = "https://phantom-phisher-ml.onrender.com";
```

Save the file!

### Reload Extension in Chrome

1. Go to `chrome://extensions/`
2. Find "Phantom Phisher Protection"
3. Click **"Remove"**
4. Click **"Load unpacked"**
5. Select `c:\Spooky\phantom-phisher\extension` folder
6. Extension now uses production APIs! 🎉

---

## Step 6: Test Everything

### Test Frontend

1. Visit your Vercel URL: `https://phantom-phisher-xxx.vercel.app`
2. **Signup** with username "TestUser"
3. Check email → Click magic link
4. Should redirect to game page ✅

### Test Game

1. Click **"Start Game"**
2. AI should generate email (via Gemini)
3. Make a guess
4. Should see ML analysis modal ✅

### Test Leaderboard

1. Play 1-2 games
2. Go to `/leaderboard`
3. Should see your username "TestUser" ✅

### Test Chrome Extension

1. Open Gmail in Chrome
2. Extension icon should show in toolbar
3. Create a test email (compose → send to yourself):
   ```
   Subject: URGENT: Account Suspended
   Body: Click here to verify: http://fake-site.com
   ```
4. Refresh Gmail
5. Warning banner should appear on email ✅

### Test All Health Endpoints

```bash
# Frontend (should load homepage)
curl https://phantom-phisher-xxx.vercel.app

# Backend
curl https://phantom-phisher-backend.onrender.com/api/health

# ML Service
curl https://phantom-phisher-ml.onrender.com/health
```

All should return `200 OK` ✅

---

## 🎯 Final Checklist

- [ ] Frontend deployed on Vercel ✅
- [ ] Backend deployed on Render ✅
- [ ] ML service deployed on Render ✅
- [ ] All environment variables set ✅
- [ ] Extension updated with production URLs ✅
- [ ] Tested signup → game → leaderboard flow ✅
- [ ] Tested Gmail scanning with extension ✅
- [ ] All health endpoints responding ✅

---

## 📊 Your Deployment URLs

**Frontend (Vercel):**

```
https://phantom-phisher-xxx.vercel.app
```

**Backend (Render):**

```
https://phantom-phisher-backend.onrender.com
```

**ML Service (Render):**

```
https://phantom-phisher-ml.onrender.com
```

**GitHub Repository:**

```
https://github.com/YOUR_USERNAME/phantom-phisher
```

---

## ⚠️ Important: Free Tier Limitations

### Render Free Tier

- **Limitation**: Services spin down after 15 minutes of inactivity
- **Impact**: First request after sleep takes 30-60 seconds (cold start)
- **Solution**: Use [UptimeRobot](https://uptimerobot.com/) to ping every 14 minutes

### Setup UptimeRobot (Optional)

1. Go to https://uptimerobot.com/ → Sign up free
2. Add 2 monitors:
   - **Backend**: `https://phantom-phisher-backend.onrender.com/api/health`
   - **ML Service**: `https://phantom-phisher-ml.onrender.com/health`
3. Set interval: **15 minutes**
4. Services will stay awake! ✅

### Vercel Free Tier

- ✅ **Unlimited deployments**
- ✅ **100GB bandwidth/month**
- ✅ **Perfect for this project!**

---

## 🐛 Troubleshooting Deployment

### Frontend: Build Failed

**Error**: `Module not found` or `TypeScript errors`

**Solution**:

```bash
# Test build locally first
cd frontend
npm run build

# If successful, push to GitHub and redeploy
git add .
git commit -m "fix: build errors"
git push
```

### Backend: Service Unavailable

**Error**: `503 Service Unavailable`

**Cause**: Free tier cold start (service was sleeping)

**Solution**:

- Wait 30-60 seconds and try again
- Service will wake up
- Or setup UptimeRobot (see above)

### ML Service: Slow Predictions

**Error**: Predictions take 60+ seconds

**Cause**: Cold start + large Python libraries

**Solution**:

- First request is slow (cold start)
- Subsequent requests are fast
- Use UptimeRobot to keep warm

### Extension: CORS Errors

**Error**: `Access to fetch blocked by CORS`

**Cause**: Backend not allowing extension requests

**Solution**:
Backend should have CORS enabled (already in code):

```javascript
app.use(
  cors({
    origin: "*", // Allows extension
    credentials: true,
  })
);
```

### Environment Variables Not Working

**Error**: `undefined` variables in logs

**Solution**:

1. Check variable names match exactly (case-sensitive!)
2. No spaces around `=` in `.env` files
3. Redeploy after changing env vars
4. Check build logs for "Environment Variables" section

---

## 🎉 Congratulations!

Your **Phantom Phisher** is now live! 🎃👻

**Share your project:**

- Twitter: "Just deployed my #BUILD Halloween Hacks 2025 project! 🎃"
- LinkedIn: "AI-Powered phishing detection game with Chrome extension"
- Discord: Share in BUILD community

**What to do next:**

1. Add project to your portfolio
2. Create a demo video
3. Submit to BUILD Halloween Hacks 2025
4. Share with friends to test!

---

**Questions?**

- Check `TESTING-GUIDE.md` for feature testing
- Review `README.md` for technical details
- Check Render logs for debugging

**Good luck with BUILD Halloween Hacks 2025!** 🏆👻🎃
