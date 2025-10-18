# 🎯 **PHANTOM PHISHER - COMPLETE TESTING GUIDE**

**Step-by-step guide to test every feature before demo/presentation**

---

## **⚙️ SETUP (5 minutes)**

### **Step 1: Start All Services**

```powershell
# Terminal 1: ML Service
cd c:\Spooky\phantom-phisher\ml-service
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000

# Terminal 2: Backend
cd c:\Spooky\phantom-phisher\backend
npm run dev

# Terminal 3: Frontend
cd c:\Spooky\phantom-phisher\frontend
npm run dev
```

### **Step 2: Verify Services**

- ✅ ML Service: http://localhost:8000/health → Should show "healthy"
- ✅ Backend: http://localhost:3001/api/health → Should show "ok"
- ✅ Frontend: http://localhost:3000 → Should load landing page

---

## **🎮 PHASE 1 & 2: GAME FEATURES (10 minutes)**

### **Test 1: Authentication**

1. Open http://localhost:3000
2. Click **"Sign Up"**
3. Enter email + password
4. Click **"Create Account"**
5. **✅ Success**: Should redirect to game page

**Expected**: Supabase auth creates user + user_stats record

---

### **Test 2: AI Email Generation (Phase 2)**

1. On game page, wait for email to load
2. **Check email content**:
   - Subject line appears ✅
   - Body text appears ✅
   - Sender email/name shown ✅
3. **Verify AI quality**:
   - Email looks realistic ✅
   - Contains suspicious indicators (if phishing) ✅

**Expected**: Google Gemini generates contextual email OR fallback template loads

---

### **Test 3: Game Mechanics**

1. Read the email carefully
2. Click **"Phishing"** or **"Safe"** button
3. **✅ Correct Answer**:
   - ResultModal appears with green checkmark
   - Shows "Correct!" message
   - Points awarded displayed
   - Score increases in header
4. **❌ Wrong Answer**:
   - ResultModal appears with red X
   - Shows "Incorrect" message
   - Correct answer revealed
   - Streak resets to 0

**Expected**: Game logic works, stats update, modal shows

---

### **Test 4: ML Predictions (Phase 2)**

1. After answering, look at ResultModal
2. **Check ML section**:
   - Phishing probability bar (0-100%) ✅
   - Confidence level badge (Low/Medium/High) ✅
   - Indicator list (3-5 items) ✅
   - Explanation text ✅
3. **Verify accuracy**:
   - High phishing probability for phishing emails ✅
   - Low probability for safe emails ✅

**Expected**: ML service analyzes email, returns probability + indicators

---

### **Test 5: Score System**

1. Get a correct answer
2. **Check points**:
   - Base points: 10
   - Difficulty bonus: 2-10 points
   - ML bonus: +5 if ML agrees
   - Total: 12-25 points per correct answer
3. **Check streak**:
   - Increases by 1 on correct
   - Resets to 0 on wrong
   - Shows 🔥 emoji in header

**Expected**: Points accumulate, streak tracks consecutive correct answers

---

### **Test 6: Stats Tracking**

1. Play 3-5 games
2. **Check header stats**:
   - Total Score updates ✅
   - Current Streak shows ✅
   - Games Played increments ✅
3. **Refresh page**:
   - Stats persist (from database) ✅

**Expected**: Supabase stores stats, persists across sessions

---

## **🔊 PHASE 4: SOUND EFFECTS (5 minutes)**

### **Test 7: Sound System**

1. **Welcome Sound**:
   - Load game page → Hear ghost sound 👻
2. **Correct Answer**:
   - Get answer right → Happy chime (3 ascending notes) ✅
3. **Wrong Answer**:
   - Get answer wrong → Descending tone (sad) ❌
4. **Sound Toggle**:
   - Click volume icon (top-right)
   - Icon changes to muted 🔇
   - Play game → No sounds
   - Toggle back → Sounds return 🔊

**Expected**: 8 different synthesized sounds via Web Audio API

---

## **🏆 PHASE 4: ACHIEVEMENTS (10 minutes)**

### **Test 8: First Achievement**

1. **Complete first game**:
   - Achievement toast slides in from top-right
   - Shows: "👻 First Encounter"
   - Plays fanfare sound 🎺
   - Sparkles animate ✨
   - Auto-dismisses after 5 seconds
2. **Get first correct answer**:
   - "✅ Eagle Eye" achievement unlocks

**Expected**: Achievement system tracks progress in localStorage

---

### **Test 9: Multiple Achievements**

1. **Play 10 games** → "🎯 Novice Hunter" unlocks
2. **Get 5 correct in a row** → "🔥 On Fire" unlocks
3. **Reach 100 points** → "💰 Point Collector" unlocks
4. **Each unlock**:
   - Animated toast with rarity color
   - Common: Gray, Rare: Blue, Epic: Purple, Legendary: Gold
   - Sound effect plays
   - Points awarded shown

**Expected**: 17 achievements track various milestones

---

### **Test 10: Achievement Persistence**

1. Unlock 2-3 achievements
2. **Refresh page**
3. Play again
4. **Check**: Same achievements don't unlock twice ✅

**Expected**: localStorage stores unlocked achievement IDs

---

## **📊 PHASE 4: LEADERBOARD (5 minutes)**

### **Test 11: Leaderboard Access**

1. Click **"Leaderboard"** button in game header
2. **Page loads**:
   - Floating ghost animations in background 👻
   - Trophy header with rotation animation 🏆
   - "Back to Game" button visible
3. **Check layout**:
   - Top 3 have special effects (glow, icons)
   - Rank #1: Golden crown 👑
   - Rank #2: Silver medal 🥈
   - Rank #3: Bronze medal 🥉
   - Others: Numbered badges

**Expected**: Beautiful animated leaderboard page

---

### **Test 12: Leaderboard Stats**

1. **Check dashboard cards** (top section):
   - Total players count
   - Top accuracy percentage
   - Total games played
2. **Check each entry**:
   - Username displayed ✅
   - Total score shown ✅
   - Accuracy percentage ✅
   - Games played count ✅
3. **Hover over entries**:
   - Entry scales up (1.02x)
   - Slides right slightly
   - Smooth transition

**Expected**: Live data from Supabase leaderboard view

---

### **Test 13: Leaderboard Rankings**

1. Play more games to increase score
2. Refresh leaderboard
3. **Verify sorting**:
   - Highest score at top ✅
   - Ranks assigned correctly (1, 2, 3...)
4. **Check animations**:
   - Entries stagger in (0.1s delay each)
   - Top 3 glow effect pulses

**Expected**: Accurate rankings, beautiful animations

---

## **🔧 PHASE 3: CHROME EXTENSION (10 minutes)**

### **Test 14: Extension Installation**

1. Open Chrome: `chrome://extensions/`
2. Enable **"Developer mode"**
3. Click **"Load unpacked"**
4. Select: `c:\Spooky\phantom-phisher\extension`
5. **Verify**:
   - Extension appears with icon
   - No errors shown
   - "Phantom Phisher Guardian" name displays

**Expected**: Extension loads successfully

---

### **Test 15: Gmail Integration**

1. Open Gmail: https://mail.google.com
2. **Check browser console** (F12):
   - Look for: "👻 Phantom Phisher Guardian activated"
3. **Wait 3 seconds** (scan interval)
4. **Observe**:
   - Emails being scanned (console logs)
   - Safe emails get green checkmark ✅

**Expected**: Content script injected, scanning starts

---

### **Test 16: Phishing Detection**

1. **Send yourself a test email**:
   ```
   Subject: URGENT: Verify your account NOW!
   Body: Your account will be suspended in 24 hours.
   Click here immediately to verify your identity:
   http://fake-login-site.com
   ```
2. **Refresh Gmail**
3. **Wait 3 seconds**
4. **Check email**:
   - Red/orange border appears 🚨
   - Warning banner at top
   - Shows phishing probability (e.g., "85%")
   - Lists indicators (urgency, threats, suspicious link)
   - Floating ghost animation 👻

**Expected**: Extension flags phishing email with visual warning

---

### **Test 17: Extension Popup**

1. Click extension icon (👻) in Chrome toolbar
2. **Popup shows**:
   - Floating ghost header animation
   - Purple gradient background
   - Statistics:
     - Emails scanned count
     - Threats blocked count
     - Last scan timestamp
   - Service status: "✅ Active"
3. **Play more games in Gmail**:
   - Stats update in real-time (5s refresh)

**Expected**: Beautiful popup with live statistics

---

### **Test 18: Extension Edge Cases**

1. **Safe Email**:
   - Send normal email to yourself
   - Should show green checkmark ✅
   - No warning banner
2. **Medium Risk Email**:
   - Subject: "Your password will expire soon"
   - Should show orange border ⚠️
   - Caution banner (not high alert)
3. **Service Offline**:
   - Stop ML service
   - Popup shows "⚠️ ML Service offline"

**Expected**: Different risk levels handled correctly

---

## **🎬 PRESENTATION FLOW (10 minutes)**

### **Demo Script for Judges**

#### **1. Introduction (1 min)**

```
"Phishing emails steal $50 billion annually.
We built an AI-powered game to train users
AND a Chrome extension to protect them in real-time."
```

#### **2. Game Demo (3 min)**

1. **Show game page**:
   - "Here's our educational game"
   - Click through an email
   - Point out AI-generated content
2. **Answer a question**:
   - "Watch what happens when I answer"
   - Show ResultModal with ML predictions
   - "Our ML classifier analyzes every email"
3. **Demonstrate features**:
   - Sound effects (unmute/mute)
   - Achievement unlock
   - Leaderboard rankings

#### **3. Extension Demo (4 min)**

1. **Show Chrome extensions page**:
   - "But we didn't stop there"
   - "We built a real browser extension"
2. **Open Gmail**:
   - "It scans Gmail in real-time"
   - Show warning on phishing email
   - Click extension popup for stats
3. **Explain detection**:
   - "Same ML service powers both"
   - "Analyzes subject, body, sender"
   - "Shows confidence and indicators"

#### **4. Tech Stack (1 min)**

```
"Built with:
- Next.js + TypeScript frontend
- Node.js + Express backend
- Python + FastAPI ML service
- Chrome Manifest V3 extension
- Google Gemini for AI generation
- Scikit-learn for classification
- Supabase for database"
```

#### **5. Q&A (1 min)**

- **Scalability**: "ML service can be deployed to cloud"
- **Privacy**: "All processing local, no tracking"
- **Future**: "Voice assistant, mobile app, more platforms"

---

## **✅ FINAL CHECKLIST**

### **Before Demo**

- [ ] All services running (ML, backend, frontend)
- [ ] Database has sample users/scores
- [ ] Extension installed in Chrome
- [ ] Test Gmail account ready
- [ ] Sound effects working
- [ ] Achievements unlocking
- [ ] Leaderboard populated
- [ ] No console errors

### **During Demo**

- [ ] Screen recording ready
- [ ] Browser tabs organized
- [ ] Microphone tested
- [ ] Network connection stable
- [ ] Backup plan if service fails

### **After Demo**

- [ ] Answer questions confidently
- [ ] Share GitHub link
- [ ] Highlight unique features
- [ ] Emphasize real-world impact

---

## **🐛 Troubleshooting Guide**

### **Services Not Starting**

```powershell
# Check ports
netstat -an | findstr "3000 3001 8000"

# Kill processes if needed
Get-Process -Name node, python | Stop-Process -Force

# Restart services
```

### **No Sounds Playing**

- Click anywhere on page first (Web Audio requires user interaction)
- Check sound toggle is ON
- Verify browser isn't muted
- Open console, look for audio errors

### **Achievements Not Unlocking**

```javascript
// Clear localStorage
localStorage.clear();

// Check stored achievements
console.log(localStorage.getItem("unlockedAchievements"));
```

### **Extension Not Working**

- Verify ML service running: http://localhost:8000/health
- Check console for errors (F12)
- Reload extension in chrome://extensions
- Clear cache and refresh Gmail

### **ML Predictions Wrong**

- Check ML service logs
- Verify email content extraction
- Test /predict endpoint directly:

```powershell
Invoke-WebRequest -Uri "http://localhost:8000/predict" -Method POST -ContentType "application/json" -Body '{"subject":"test","body":"test","sender":"test@test.com"}'
```

---

## **📊 Testing Results Template**

Use this to track your testing:

```
✅ PHASE 1 - GAME BASICS
[ ] Authentication works
[ ] Email generation working
[ ] Answer submission functional
[ ] Stats tracking correctly

✅ PHASE 2 - ML & AI
[ ] ML predictions show in modal
[ ] Probability bar displays
[ ] Indicators listed
[ ] Explanation text appears

✅ PHASE 4 - POLISH
[ ] Sound effects play
[ ] Achievements unlock
[ ] Leaderboard loads
[ ] Animations smooth

✅ PHASE 3 - EXTENSION
[ ] Extension installs
[ ] Gmail scanning works
[ ] Warnings display
[ ] Popup shows stats

🎬 DEMO READY: [ ]
```

---

## **🎯 Success Metrics**

Your project is demo-ready when:

- ✅ All features work without errors
- ✅ No console errors
- ✅ Animations are smooth
- ✅ Sounds play correctly
- ✅ Extension detects phishing
- ✅ Leaderboard shows data
- ✅ You can explain the tech

**You're ready to WIN BUILD Halloween Hacks 2025!** 🏆👻🎃
