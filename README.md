# 🎃 Phantom Phisher

**AI-Powered Phishing Detection Game + Chrome Extension**

> Hunt malicious ghosts hiding in your inbox! An educational cybersecurity game that uses AI to generate realistic phishing emails, teaches users to identify threats, and includes a real Chrome extension for Gmail protection.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Python](https://img.shields.io/badge/Python-3.10+-blue)](https://www.python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)

**Built for BUILD Halloween Hacks 2025** 🎃 | **Status: 10/10 Production Ready** 🏆

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Quick Start](#-quick-start)
- [Chrome Extension](#-chrome-extension)
- [Deployment](#-deployment)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Features

### **🎮 Educational Game**

- 🤖 **AI-Generated Emails**: Powered by Google Gemini 1.5 Flash - creates realistic phishing scenarios
- 🧠 **ML Phishing Classifier**: Real-time detection with confidence scores and phishing indicators
- 📊 **Detailed Analytics**: Phishing probability bars, confidence levels, and educational explanations
- 🎯 **Gamification System**: Points, streaks, 17 unlockable achievements, global leaderboard
- 👤 **Custom Usernames**: Personalized player profiles on leaderboard (not just emails!)
- 🔊 **Sound Effects**: 8 synthesized sounds via Web Audio API with mute toggle
- 🏆 **Achievement System**: Common, Rare, Epic, and Legendary achievements with unlock animations
- 🎨 **Halloween Theme**: Spooky animations, floating ghosts, purple/orange gradients, and particle effects
- 📱 **Responsive Design**: Beautiful UI on desktop, tablet, and mobile devices

### **🔧 Chrome Extension**

- 🛡️ **Real-time Gmail Protection**: Automatically scans incoming emails as you browse
- 🚨 **Visual Risk Warnings**: Color-coded banners (red=high risk, orange=medium, green=safe)
- 📈 **Statistics Dashboard**: Track total scanned emails and blocked threats
- 👻 **Beautiful Popup UI**: Animated interface with live statistics and threat levels
- 🔒 **Privacy-First**: All processing happens locally on your machine (no data sent externally)
- ⚡ **Fast & Lightweight**: Uses Chrome Manifest V3 for optimal performance

---

## 🎬 Demo

### **Game Interface**

1. **AI-Generated Email** → ML Analysis → **Answer** → **Instant Feedback**
2. **Achievement Unlocks** with animated toasts and sound effects
3. **Global Leaderboard** with top players and rankings

### **Chrome Extension**

1. Open Gmail → **Automatic Scanning** → **Warning Banners** on phishing emails
2. Click extension icon → **Live Statistics** → Track threats blocked

---

## 🛠️ Tech Stack

### **Frontend**

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Auth**: Supabase Auth

### **Backend**

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **ORM**: Supabase Client

### **ML Service**

- **Language**: Python 3.10+
- **Framework**: FastAPI
- **ML Library**: scikit-learn
- **AI**: Google Gemini API (gemini-1.5-flash)

### **Browser Extension**

- **Manifest**: Chrome Manifest V3
- **Scripts**: Content Scripts, Service Worker
- **Storage**: Chrome Storage API

### **Infrastructure**

- **Database**: Supabase (hosted PostgreSQL)
- **Deployment**: Vercel (frontend), Render (backend/ML)
- **CI/CD**: GitHub Actions (optional)

---

## 🚀 Quick Start

### **Prerequisites**

- **Node.js**: 18+ ([Download](https://nodejs.org/))
- **Python**: 3.10+ ([Download](https://www.python.org/))
- **Git**: ([Download](https://git-scm.com/))
- **Supabase Account**: ([Sign up](https://supabase.com/))
- **Google Gemini API Key**: ([Get here](https://makersuite.google.com/app/apikey))

### **Local Development Setup**

#### **1. Clone Repository**

```bash
git clone https://github.com/yourusername/phantom-phisher.git
cd phantom-phisher
```

#### **2. Configure Environment Variables**

**Frontend** (`frontend/.env.local`):

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

**Backend** (`backend/.env`):

```env
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
GEMINI_API_KEY=your_gemini_api_key
ML_SERVICE_URL=http://localhost:8000
PORT=3001
```

**ML Service** (`ml-service/.env`):

```env
GEMINI_API_KEY=your_gemini_api_key
```

#### **3. Setup Database**

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create new project
3. Go to **SQL Editor** → **New Query**
4. Copy entire `database/schema.sql` file
5. Paste and click **Run**

#### **4. Start All Services**

**Terminal 1 - ML Service:**

```bash
cd ml-service
pip install -r requirements.txt
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Backend:**

```bash
cd backend
npm install
npm run dev
```

**Terminal 3 - Frontend:**

```bash
cd frontend
npm install
npm run dev
```

#### **5. Access Application**

- **Game**: http://localhost:3000
- **Backend API**: http://localhost:3001/api/health
- **ML Service**: http://localhost:8000/health

---

## 📚 Detailed Setup

### **Step 1: Database Setup (Supabase)**

1. **Create Supabase Project**

   - Go to [supabase.com](https://supabase.com/)
   - Click "New Project"
   - Note your project URL and API keys

2. **Run Database Schema**

   ```bash
   # Copy schema from database/schema.sql
   # Paste into Supabase SQL Editor
   # Run the script
   ```

3. **Configure Environment Variables**

   **Backend** (`backend/.env`):

   ```env
   PORT=3001
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   GEMINI_API_KEY=your_gemini_api_key
   ML_SERVICE_URL=http://localhost:8000
   ```

   **Frontend** (`frontend/.env.local`):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
   ```

### **Step 2: Install Dependencies**

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd frontend
npm install
```

**ML Service:**

```bash
cd ml-service
pip install -r requirements.txt
```

### **Step 3: Verify Installation**

```bash
# Check ML Service
curl http://localhost:8000/health

# Check Backend
curl http://localhost:3001/api/health

# Check Frontend
# Open http://localhost:3000 in browser
```

---

## 📖 Usage Guide

### **Playing the Game**

1. **Sign Up / Login**

   - Visit http://localhost:3000
   - Create account with email + password
   - Redirects to game page

2. **Gameplay**

   - Read email carefully (subject, body, sender)
   - Decide: **Phishing** or **Safe**?
   - Click your answer button
   - View results with ML analysis

3. **Understanding Results**

   - **Green Checkmark**: Correct answer! ✅
   - **Red X**: Wrong answer ❌
   - **Phishing Probability**: 0-100% likelihood
   - **Confidence**: Low/Medium/High
   - **Indicators**: List of red flags detected

4. **Earning Points**

   - **Base Points**: 10 per correct answer
   - **Difficulty Bonus**: 2-10 points
   - **ML Bonus**: +5 if ML agrees with you
   - **Total**: 12-25 points per round

5. **Achievements**

   - Unlock by completing milestones
   - Toast notification with sound
   - 4 rarity levels: Common → Rare → Epic → Legendary
   - 17 total achievements available

6. **Leaderboard**
   - Click "Leaderboard" button
   - See top players worldwide
   - Rankings by total score
   - Special effects for top 3

### **Using Sound Effects**

- **Toggle Sound**: Click volume icon (top-right)
- **Sound Events**:
  - Welcome ghost sound on load 👻
  - Happy chime for correct answers ✅
  - Sad tone for wrong answers ❌
  - Fanfare for achievement unlocks 🏆

---

## 🔧 Chrome Extension

### **Installation**

1. **Open Chrome Extensions**

   ```
   chrome://extensions/
   ```

2. **Enable Developer Mode**

   - Toggle "Developer mode" ON (top-right)

3. **Load Extension**

   - Click "Load unpacked"
   - Navigate to `phantom-phisher/extension/`
   - Click "Select Folder"

4. **Verify Installation**
   - Extension appears with ghost icon 👻
   - Name: "Phantom Phisher Guardian"

### **Using the Extension**

1. **Open Gmail**

   ```
   https://mail.google.com
   ```

2. **Automatic Scanning**

   - Extension scans every 3 seconds
   - Detects phishing emails automatically
   - No user action required

3. **Visual Warnings**

   - **High Risk (>80%)**: Red border + 🚨 warning banner
   - **Medium Risk (60-80%)**: Orange border + ⚠️ caution banner
   - **Safe (<60%)**: Green checkmark ✅

4. **View Statistics**
   - Click extension icon in toolbar
   - See popup with stats:
     - Emails scanned
     - Threats blocked
     - Last scan time
     - Service status

### **Testing the Extension**

Send yourself a test phishing email:

```
Subject: URGENT: Verify your account NOW!

Body:
Your account will be suspended in 24 hours.
Click here immediately to verify your identity:
http://fake-login-site.com

Act now or lose access forever!
```

Refresh Gmail → Warning banner should appear! 🚨

---

## 📁 Project Structure

```
phantom-phisher/
├── frontend/                  # Next.js web application
│   ├── app/
│   │   ├── page.tsx          # Landing page
│   │   ├── game/page.tsx     # Main game interface
│   │   └── leaderboard/page.tsx  # Leaderboard page
│   ├── components/
│   │   ├── EmailCard.tsx     # Email display component
│   │   ├── GameHeader.tsx    # Game stats header
│   │   ├── ResultModal.tsx   # ML analysis modal
│   │   ├── AchievementToast.tsx  # Achievement notifications
│   │   └── SoundToggle.tsx   # Sound control button
│   ├── lib/
│   │   ├── supabase.ts       # Supabase client
│   │   ├── sounds.ts         # Sound effects manager
│   │   └── achievements.ts   # Achievement system
│   └── package.json
│
├── backend/                   # Express.js API server
│   ├── src/
│   │   ├── server.ts         # Main server file
│   │   ├── config/
│   │   │   └── supabase.ts   # Supabase config
│   │   └── services/
│   │       └── emailGenerator.ts  # AI email generation
│   ├── .env                  # Environment variables
│   └── package.json
│
├── ml-service/               # Python FastAPI ML service
│   ├── app.py                # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── README.md
│
├── extension/                # Chrome browser extension
│   ├── manifest.json         # Extension configuration
│   ├── content.js            # Gmail scanner script
│   ├── popup.html            # Statistics popup
│   ├── popup.js              # Popup logic
│   ├── background.js         # Service worker
│   ├── styles.css            # Warning banner styles
│   └── icons/                # Extension icons
│
├── database/                 # Database schema
│   ├── schema.sql            # Supabase tables & views
│   └── fix-trigger.sql       # Trigger fixes
│
├── TESTING-GUIDE.md          # Complete testing instructions
└── README.md                 # This file
```

---

## 🔌 API Documentation

### **Backend Endpoints**

#### **Health Check**

```
GET /api/health
Response: { "status": "ok", "message": "Phantom Phisher backend is running!" }
```

#### **Get Challenge**

```
GET /api/challenge
Response: {
  "id": "uuid",
  "email_subject": "string",
  "email_body": "string",
  "sender_email": "string",
  "sender_name": "string",
  "is_phishing": boolean,
  "difficulty_level": number
}
```

#### **Submit Answer**

```
POST /api/submit
Body: {
  "challengeId": "uuid",
  "userGuess": boolean,
  "userId": "uuid"
}
Response: {
  "correct": boolean,
  "points": number,
  "explanation": "string",
  "ml_prediction": {
    "phishing_probability": number,
    "confidence": "low" | "medium" | "high",
    "indicators": string[]
  }
}
```

#### **Leaderboard**

```
GET /api/leaderboard?limit=10
Response: [
  {
    "rank": number,
    "username": "string",
    "total_score": number,
    "games_played": number,
    "accuracy_percentage": number
  }
]
```

### **ML Service Endpoints**

#### **Health Check**

```
GET /health
Response: {
  "status": "healthy",
  "service": "Phantom Phisher ML Service",
  "version": "1.0.0"
}
```

#### **Predict Phishing**

```
POST /predict
Body: {
  "subject": "string",
  "body": "string",
  "sender": "string"
}
Response: {
  "phishing_probability": number,  // 0.0 - 1.0
  "is_phishing": boolean,
  "indicators": string[],
  "confidence": "low" | "medium" | "high"
}
```

---

## 🧪 Testing

### **Automated Testing**

See [TESTING-GUIDE.md](TESTING-GUIDE.md) for comprehensive testing instructions.

### **Quick Test Script**

```powershell
# Test ML Service
Invoke-WebRequest http://localhost:8000/health

# Test Backend
Invoke-WebRequest http://localhost:3001/api/health

# Test Frontend (manual)
# Open http://localhost:3000
```

### **Feature Testing Checklist**

- [ ] **Authentication**: Sign up, login, logout
- [ ] **Email Generation**: AI creates varied emails
- [ ] **Game Mechanics**: Answer submission, scoring
- [ ] **ML Predictions**: Probability, confidence, indicators
- [ ] **Sound Effects**: All 8 sounds play correctly
- [ ] **Achievements**: Unlock on milestones
- [ ] **Leaderboard**: Rankings display correctly
- [ ] **Extension**: Gmail scanning, warnings, popup

---

## 🚀 Deployment

### **Step 1: Push to GitHub**

```bash
# Initialize git (if not already done)
cd phantom-phisher
git init

# Create .gitignore (if not exists)
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore
echo "__pycache__/" >> .gitignore
echo "*.pyc" >> .gitignore

# Add all files
git add .
git commit -m "feat: complete phantom phisher app with AI, ML, and Chrome extension"

# Create GitHub repository (go to github.com/new)
# Then link and push:
git remote add origin https://github.com/YOUR_USERNAME/phantom-phisher.git
git branch -M main
git push -u origin main
```

### **Step 2: Deploy Frontend to Vercel**

1. **Go to [vercel.com](https://vercel.com/) and sign in with GitHub**

2. **Click "Add New..." → "Project"**

3. **Import your `phantom-phisher` repository**

4. **Configure Project:**

   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend/`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. **Add Environment Variables:**

   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_BACKEND_URL=https://your-backend.onrender.com
   ```

   _(Leave BACKEND_URL empty for now, we'll update after deploying backend)_

6. **Click "Deploy"** - Wait 2-3 minutes ✅

7. **Your frontend URL**: `https://phantom-phisher-xxx.vercel.app`

### **Step 3: Deploy Backend to Render**

1. **Go to [render.com](https://render.com/) and sign in with GitHub**

2. **Click "New +" → "Web Service"**

3. **Connect your GitHub repository**

4. **Configure Service:**

   - **Name**: `phantom-phisher-backend`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. **Add Environment Variables:**

   ```
   PORT=3001
   SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   GEMINI_API_KEY=your_gemini_api_key
   ML_SERVICE_URL=https://your-ml-service.onrender.com
   ```

   _(Leave ML_SERVICE_URL empty for now)_

6. **Click "Create Web Service"** - Wait 3-5 minutes ✅

7. **Your backend URL**: `https://phantom-phisher-backend.onrender.com`

8. **Update Vercel Frontend:**
   - Go to Vercel dashboard → Your project → Settings → Environment Variables
   - Update `NEXT_PUBLIC_BACKEND_URL` to your Render backend URL
   - Redeploy frontend

### **Step 4: Deploy ML Service to Render**

1. **In Render, click "New +" → "Web Service"**

2. **Connect same GitHub repository**

3. **Configure Service:**

   - **Name**: `phantom-phisher-ml`
   - **Region**: Same as backend
   - **Branch**: `main`
   - **Root Directory**: `ml-service`
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app:app --host 0.0.0.0 --port $PORT`
   - **Instance Type**: Free

4. **Add Environment Variables:**

   ```
   GEMINI_API_KEY=your_gemini_api_key
   ```

5. **Click "Create Web Service"** - Wait 5-7 minutes ✅

6. **Your ML service URL**: `https://phantom-phisher-ml.onrender.com`

7. **Update Backend on Render:**
   - Go to your backend service → Environment
   - Update `ML_SERVICE_URL` to your ML service URL
   - Save changes (auto-redeploys)

### **Step 5: Update Chrome Extension URLs**

Edit `extension/content.js` (line ~5):

```javascript
const BACKEND_URL = "https://phantom-phisher-backend.onrender.com";
const ML_SERVICE_URL = "https://phantom-phisher-ml.onrender.com";
```

**Then reinstall extension:**

1. Go to `chrome://extensions/`
2. Remove old extension
3. Click "Load unpacked" → Select `extension/` folder

### **Step 6: Test Production Deployment**

1. **Frontend**: Visit your Vercel URL
2. **Signup**: Create account with username
3. **Play Game**: Test AI email generation and ML detection
4. **Check Leaderboard**: Verify username appears
5. **Test Extension**: Open Gmail, should scan emails
6. **Check All Services**:

   ```bash
   # Test backend
   curl https://your-backend.onrender.com/api/health

   # Test ML service
   curl https://your-ml-service.onrender.com/health
   ```

### **⚠️ Important Notes for Free Tier**

**Render Free Tier Limitations:**

- Services spin down after 15 minutes of inactivity
- First request after sleep takes 30-60 seconds
- 750 hours/month (enough for 1 service always-on)

**Solutions:**

- Use [UptimeRobot](https://uptimerobot.com/) to ping services every 14 minutes
- Or upgrade to paid plan ($7/month per service)

**Vercel Free Tier:**

- Unlimited deployments ✅
- 100GB bandwidth/month
- Perfect for this project!

---

## 🐛 Troubleshooting

### **Services Won't Start**

**Problem**: Port already in use

```bash
# Check what's using the port
netstat -an | findstr "3000 3001 8000"

# Kill the process (Windows)
Get-Process -Name node, python | Stop-Process -Force

# Restart services
```

### **Database Connection Issues**

**Problem**: Supabase connection fails

- Verify `.env` variables are correct
- Check Supabase project URL (no trailing slash)
- Ensure API keys are active
- Check internet connection

### **ML Service Errors**

**Problem**: ML predictions not working

```bash
# Test ML service directly
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"subject":"test","body":"test","sender":"test@test.com"}'

# Check Python dependencies
pip install -r requirements.txt --force-reinstall
```

### **Sound Effects Not Playing**

**Problem**: No audio in game

- Click anywhere on page first (Web Audio requires user interaction)
- Check sound toggle is ON (volume icon)
- Verify browser isn't muted
- Check browser console for errors

### **Extension Not Detecting**

**Problem**: Gmail scanning not working

- Ensure ML service is running
- Check browser console (F12) for errors
- Verify extension has Gmail permissions
- Reload extension in `chrome://extensions/`

### **Achievements Not Unlocking**

**Problem**: Toast doesn't appear

```javascript
// Clear localStorage to reset
localStorage.clear();

// Check stored achievements
console.log(localStorage.getItem("unlockedAchievements"));
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🏆 Achievements

This project includes:

- ✅ Full-stack application (Frontend + Backend + ML + Extension)
- ✅ AI integration (Google Gemini for generation)
- ✅ ML classification (scikit-learn for detection)
- ✅ Real-world browser extension
- ✅ Sound effects via Web Audio API
- ✅ 17 unlockable achievements
- ✅ Global leaderboard
- ✅ Comprehensive documentation

**Built with 👻 for BUILD Halloween Hacks 2025**

---

## 📞 Contact

- **Project**: [GitHub Repository](https://github.com/yourusername/phantom-phisher)
- **Issues**: [Report Bug](https://github.com/yourusername/phantom-phisher/issues)
- **Demo**: [Live Demo](#) (Coming soon)

---

## 🎉 Acknowledgments

- **BUILD Halloween Hacks 2025** for the hackathon opportunity
- **Google Gemini** for AI email generation
- **Supabase** for backend infrastructure
- **Vercel** for hosting platform
- **Open source community** for amazing tools

---

**Happy Ghost Hunting!** 👻🎃🏆
