# 👻 Phantom Phisher Guardian - Chrome Extension

AI-powered phishing detection for Gmail. Protect yourself from malicious ghosts in your inbox!

---

## **🎯 Features**

- ✅ **Real-time Gmail scanning** - Automatically detects phishing emails as you browse
- 🤖 **AI-powered detection** - Uses machine learning to identify threats
- 🎨 **Visual warnings** - Color-coded banners for different risk levels
- 📊 **Statistics tracking** - Monitor scanned emails and blocked threats
- 👻 **Spooky theme** - Halloween-themed UI with floating ghost animations

---

## **📋 Prerequisites**

1. **Chrome Browser** (or Chromium-based browser)
2. **ML Service running** at http://localhost:8000
   - See main README for ML service setup

---

## **🚀 Installation**

### **Step 1: Start the ML Service**

```powershell
cd c:\Spooky\phantom-phisher\ml-service
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Verify it's running: http://localhost:8000/health

### **Step 2: Load Extension in Chrome**

1. Open Chrome
2. Navigate to: `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Select this folder: `c:\Spooky\phantom-phisher\extension`
6. Extension should load successfully ✅

**Note**: Extension will use default Chrome icon (icons removed for quick testing). You can add custom icons later if needed.

### **Step 3: Grant Permissions**

The extension will request permission to:

- Access Gmail (https://mail.google.com/*)
- Store statistics locally

Click **Allow** to enable phishing detection.

---

## **🎮 How to Use**

### **Automatic Scanning**

1. Open Gmail: https://mail.google.com
2. Extension automatically starts scanning your emails
3. Look for warning banners on suspicious emails

### **View Statistics**

1. Click the 👻 extension icon in Chrome toolbar
2. Popup shows:
   - Total emails scanned
   - Threats detected
   - Last scan time
   - Service status

### **Understanding Warnings**

#### **🚨 High Risk (Red Border)**

- Phishing probability > 80%
- Strong suspicious indicators
- **Action**: Do NOT click any links, delete email

#### **⚠️ Suspicious (Orange Border)**

- Phishing probability 60-80%
- Some suspicious indicators
- **Action**: Verify sender before taking any action

#### **✅ Safe (Green Checkmark)**

- Phishing probability < 60%
- No major red flags
- **Action**: Email appears legitimate

---

## **🧪 Testing**

### **Create Test Phishing Emails**

Send yourself emails with suspicious content:

**Example 1: Urgent Account Warning**

```
Subject: URGENT: Your account will be suspended
Body: Dear user, your account has been compromised.
Click here immediately to verify your identity or
your account will be deleted in 24 hours.
```

**Example 2: Prize Scam**

```
Subject: Congratulations! You've won $1,000,000
Body: Click this link to claim your prize now!
Limited time offer. Act fast!
```

**Example 3: Password Reset Trick**

```
Subject: Password expiration notice
Body: Your password will expire in 2 hours.
Update it here: http://fake-login-page.com
```

The extension should flag these with warnings!

---

## **🔧 Technical Details**

### **Architecture**

```
Gmail Page
    ↓
Content Script (content.js)
    ↓
ML Service (localhost:8000)
    ↓
Prediction Result
    ↓
Visual Warning Banner
```

### **Files**

- `manifest.json` - Extension configuration (Manifest V3)
- `content.js` - Main scanning logic
- `styles.css` - Warning banner styles
- `popup.html` - Statistics popup UI
- `popup.js` - Popup logic
- `background.js` - Service worker

### **Scanning Process**

1. **Detection**: Finds email elements in Gmail DOM
2. **Extraction**: Gets subject, body, sender
3. **Classification**: Calls ML service `/predict` endpoint
4. **Visualization**: Adds warning banners based on risk level

### **Performance**

- Scans every 3 seconds
- Processes up to 5 emails per scan
- Minimal performance impact
- Runs only on Gmail

---

## **🐛 Troubleshooting**

### **No warnings appearing?**

**Check ML Service:**

```powershell
# Test ML service
Invoke-WebRequest http://localhost:8000/health
```

**Check Browser Console:**

1. Open Gmail
2. Press F12 (Developer Tools)
3. Go to Console tab
4. Look for: "👻 Phantom Phisher Guardian activated"

**Common Issues:**

- ML service not running → Start it with uvicorn
- CORS errors → ML service already configured for CORS
- Extension not loaded → Reload in chrome://extensions

### **Extension not loading?**

1. Go to `chrome://extensions/`
2. Enable **Developer mode**
3. Click **Reload** button under extension
4. Check for errors in extension details

### **Statistics not updating?**

1. Check Chrome storage: `chrome://extensions/` → Extension details → Storage
2. Clear storage and reload extension
3. Refresh Gmail page

---

## **🎨 Customization**

### **Adjust Risk Thresholds**

Edit `content.js` line 80:

```javascript
if (probability > 0.6) {  // Change threshold here
```

### **Change Scan Interval**

Edit `content.js` line 8:

```javascript
const SCAN_INTERVAL = 3000; // Change to your preference (ms)
```

### **Customize Warning Styles**

Edit `styles.css` to change colors, animations, etc.

---

## **📊 Privacy**

- ✅ **All processing is local** - Emails analyzed on your machine
- ✅ **No data sent to external servers** - Only localhost ML service
- ✅ **No tracking or analytics** - Zero telemetry
- ✅ **Open source** - Inspect all code
- ✅ **Statistics stored locally** - Chrome local storage only

---

## **🚀 Production Deployment** (Future)

To deploy as a public extension:

1. **Create proper icons** (16x16, 48x48, 128x128)
2. **Deploy ML service** to cloud (Render, Railway, etc.)
3. **Update ML_SERVICE_URL** in content.js
4. **Add OAuth** for secure API access
5. **Submit to Chrome Web Store**
6. **Add privacy policy** and terms

---

## **🎃 Halloween Hacks 2025**

Built for BUILD Halloween Hacks hackathon as part of the **Phantom Phisher** project.

**Project Components:**

1. 🎮 Game - Learn to detect phishing (Next.js web app)
2. 🤖 ML Service - AI classification (Python FastAPI)
3. 🌐 Chrome Extension - Real-world protection (this!)

---

## **📝 License**

MIT License - See main project README

---

## **🙋 Support**

Issues? Questions? Check the main project documentation or browser console for debugging info.

**Happy phishing hunting!** 👻🎃
