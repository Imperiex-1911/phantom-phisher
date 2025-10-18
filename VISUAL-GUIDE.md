# 🎃 VISUAL SETUP GUIDE - Phase 1

## 🎯 YOUR MISSION: Get This Running in 30 Minutes

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   🎃 PHANTOM PHISHER - PHASE 1 SETUP                   │
│                                                         │
│   Current Status: ✅ Code Ready                        │
│   Your Task: ⚠️ Configuration Needed                  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## 📋 STEP-BY-STEP CHECKLIST

### ☑️ **STEP 1: Supabase Setup** (5 min)

```
1. Open Browser → https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub/Email
4. Create New Project:
   Name: phantom-phisher
   Password: [CREATE STRONG PASSWORD]
   Region: [CHOOSE CLOSEST]
5. Wait ~2 minutes for setup
6. Click ⚙️ Settings → API
7. COPY THESE 3 VALUES ✍️:

   ┌────────────────────────────────────────────┐
   │ Project URL:                               │
   │ https://xxxxx.supabase.co                  │
   │                                            │
   │ anon public:                               │
   │ eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...   │
   │                                            │
   │ service_role: (click Reveal)               │
   │ eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...   │
   └────────────────────────────────────────────┘

   💾 PASTE THESE SOMEWHERE SAFE!
```

---

### ☑️ **STEP 2: Gemini API Key** (3 min)

```
1. Open Browser → https://ai.google.dev
2. Click "Get API key in Google AI Studio"
3. Sign in with Google
4. Click "Get API Key" → "Create API key"
5. COPY THIS VALUE ✍️:

   ┌────────────────────────────────────────────┐
   │ Gemini API Key:                            │
   │ AIzaSy...                                  │
   └────────────────────────────────────────────┘

   💾 SAVE THIS!
```

---

### ☑️ **STEP 3: Database Schema** (2 min)

```
1. Go back to Supabase Dashboard
2. Click "SQL Editor" (left sidebar)
3. Click "New Query"
4. Open File Explorer:
   c:\Spooky\phantom-phisher\database\schema.sql
5. Press Ctrl+A (select all)
6. Press Ctrl+C (copy)
7. Go back to Supabase SQL Editor
8. Press Ctrl+V (paste)
9. Click "Run" or press Ctrl+Enter

   ✅ SUCCESS MESSAGE:
   "✅ Database schema created successfully!"
   "👻 Phantom Phisher is ready to hunt ghosts!"
```

---

### ☑️ **STEP 4: Frontend Environment** (2 min)

```
Open PowerShell:

cd c:\Spooky\phantom-phisher\frontend
copy .env.example .env.local
notepad .env.local

Paste this (with YOUR values):

┌────────────────────────────────────────────────────────┐
│ NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co    │
│ NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...             │
│ NEXT_PUBLIC_BACKEND_URL=http://localhost:3001         │
└────────────────────────────────────────────────────────┘

Save: Ctrl+S
Close: Alt+F4
```

---

### ☑️ **STEP 5: Backend Environment** (2 min)

```
In PowerShell:

cd c:\Spooky\phantom-phisher\backend
copy .env.example .env
notepad .env

Paste this (with YOUR values):

┌────────────────────────────────────────────────────────┐
│ PORT=3001                                              │
│ SUPABASE_URL=https://xxxxx.supabase.co                │
│ SUPABASE_SERVICE_KEY=eyJhbGci... [service_role key]   │
│ GEMINI_API_KEY=AIzaSy...                              │
└────────────────────────────────────────────────────────┘

Save: Ctrl+S
Close: Alt+F4
```

---

### ☑️ **STEP 6: Install Dependencies** (5 min)

```
PowerShell - Frontend:

cd c:\Spooky\phantom-phisher\frontend
npm install

⏳ Wait 2-3 minutes...

✅ Should see: "added XXX packages"

───────────────────────────────────────────────────────

PowerShell - Backend:

cd c:\Spooky\phantom-phisher\backend
npm install

⏳ Wait 2-3 minutes...

✅ Should see: "added XXX packages"
```

---

### ☑️ **STEP 7: Start Everything** (2 min)

```
You need TWO PowerShell windows:

┌─────────────────────────────────────────────────────┐
│  POWERSHELL WINDOW #1 - BACKEND                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  cd c:\Spooky\phantom-phisher\backend              │
│  npm run dev                                        │
│                                                     │
│  ✅ SUCCESS:                                        │
│  🎃 Phantom Phisher backend running on port 3001   │
│  👻 Health check: http://localhost:3001/api/health │
│                                                     │
│  ⚠️ KEEP THIS RUNNING - DON'T CLOSE!              │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  POWERSHELL WINDOW #2 - FRONTEND                    │
├─────────────────────────────────────────────────────┤
│                                                     │
│  cd c:\Spooky\phantom-phisher\frontend             │
│  npm run dev                                        │
│                                                     │
│  ✅ SUCCESS:                                        │
│  - Local:   http://localhost:3000                  │
│  - ready in XXXXms                                  │
│                                                     │
│  ⚠️ KEEP THIS RUNNING - DON'T CLOSE!              │
└─────────────────────────────────────────────────────┘
```

---

### ☑️ **STEP 8: Test It!** (5 min)

```
1. Open Browser: http://localhost:3000

   ✅ YOU SHOULD SEE:
   ┌────────────────────────────────────────┐
   │              👻                        │
   │       Phantom Phisher                  │
   │   Hunt malicious ghosts in your inbox! │
   │                                        │
   │   [Enter your email]                   │
   │   [Enter the Haunted Realm] 🎃         │
   └────────────────────────────────────────┘

2. Enter your email address
3. Click "Enter the Haunted Realm"
4. Check your email inbox (30-60 sec)
5. Click magic link in email
6. You're redirected to game!

   ✅ GAME SCREEN:
   ┌────────────────────────────────────────┐
   │  👻 Ghost Hunt          [Logout]       │
   │  ────────────────────────────────      │
   │  [Score: 0] [Streak: 0] [Games: 0]     │
   │                                        │
   │  From: security@paypa1-secure.com      │
   │  Subject: URGENT: Verify Account       │
   │  ──────────────────────────────────    │
   │  Dear valued customer...               │
   │                                        │
   │  [👻 PHISHING!] [🛡️ SAFE]             │
   └────────────────────────────────────────┘

7. Click an answer
8. See alert: "✅ Correct! +12 points" or "❌ Wrong!"
9. New email loads automatically

   🎉 IT WORKS!
```

---

## 🎯 QUICK VISUAL CHECKLIST

```
Setup Checklist:
□ Supabase account created
□ Database schema executed
□ Gemini API key obtained
□ frontend/.env.local created
□ backend/.env created
□ npm install (frontend) completed
□ npm install (backend) completed
□ Backend running (port 3001)
□ Frontend running (port 3000)
□ Can access login page
□ Received magic link email
□ Can log in and play
```

---

## 🚨 TROUBLESHOOTING VISUAL GUIDE

### ❌ Backend Won't Start

```
ERROR: "Cannot find module '@supabase/supabase-js'"
FIX:
  cd c:\Spooky\phantom-phisher\backend
  npm install
```

### ❌ Frontend Shows "Failed to fetch"

```
ERROR: Network error / Connection refused
FIX:
  1. Check backend is running
  2. Open http://localhost:3001/api/health
     Should see: {"status":"ok"...}
  3. If not, restart backend
```

### ❌ Email Not Arriving

```
ERROR: No magic link email received
FIX:
  1. Check spam/junk folder
  2. Wait 60 seconds (Supabase rate limit)
  3. Try different email
  4. Check .env.local has correct Supabase keys
```

### ❌ Database Errors

```
ERROR: "relation does not exist" / "table not found"
FIX:
  1. Go to Supabase → SQL Editor
  2. Re-run database/schema.sql
  3. Make sure you see success message
```

---

## 🎉 SUCCESS INDICATORS

```
✅ Backend Console Shows:
   🎃 Phantom Phisher backend running on port 3001
   👻 Health check: http://localhost:3001/api/health

✅ Frontend Console Shows:
   - Local:   http://localhost:3000
   - ready in XXXXms

✅ Browser Shows:
   Spooky login page with floating ghosts

✅ After Login:
   Game page with email challenges and score

✅ After Playing:
   Score increases when you answer correctly
```

---

## 📊 TIME BREAKDOWN

```
┌──────────────────────────────────┬──────────┐
│ Task                             │ Time     │
├──────────────────────────────────┼──────────┤
│ Supabase setup                   │  5 min   │
│ Gemini API key                   │  3 min   │
│ Database schema                  │  2 min   │
│ Environment files                │  4 min   │
│ npm install (both)               │  6 min   │
│ Start servers                    │  2 min   │
│ Test & verify                    │  5 min   │
├──────────────────────────────────┼──────────┤
│ TOTAL                            │ 27 min   │
└──────────────────────────────────┴──────────┘
```

---

## 🎯 WHAT TO DO AFTER SUCCESS

```
1. ✅ Verify everything works
2. 📸 Take screenshots
3. 💬 Let me know it's working
4. 🚀 We move to Phase 2!
```

---

## 💡 PRO TIPS

```
💡 Tip 1: Keep both PowerShell windows visible
💡 Tip 2: Don't close terminals while using app
💡 Tip 3: Bookmark localhost:3000
💡 Tip 4: Save your API keys in a password manager
💡 Tip 5: Take notes of what works for demo video
```

---

## 🏁 READY TO START?

```
┌─────────────────────────────────────────────────┐
│                                                 │
│   Open this file now:                           │
│                                                 │
│   📁 c:\Spooky\phantom-phisher\START-HERE.md   │
│                                                 │
│   Follow steps 1-7 above ☝️                    │
│                                                 │
│   Good luck! 👻🎃                               │
│                                                 │
└─────────────────────────────────────────────────┘
```
