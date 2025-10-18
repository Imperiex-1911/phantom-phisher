# 🚀 QUICK START - Chrome Extension

## **3-Step Installation**

### **1️⃣ Start ML Service**

```powershell
cd c:\Spooky\phantom-phisher\ml-service
python -m uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

### **2️⃣ Load Extension**

1. Chrome → `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select: `c:\Spooky\phantom-phisher\extension`

### **3️⃣ Test on Gmail**

1. Open: https://mail.google.com
2. Send yourself a test email:
   ```
   Subject: URGENT: Verify your account NOW!
   Body: Click here immediately or your account will be deleted in 24 hours!
   ```
3. Refresh Gmail
4. Watch for warning banner! 🚨

---

## **Check Status**

Click extension icon 👻 to see:

- Emails scanned ✉️
- Threats blocked 🛡️
- Service status ✅

---

## **Troubleshooting**

**No warnings?**

- Check ML service: http://localhost:8000/health
- Open browser console (F12), look for: "👻 Phantom Phisher Guardian activated"
- Reload extension in chrome://extensions

**Extension errors?**

- Enable Developer mode
- Check for red errors in chrome://extensions
- Reload extension

---

## **You're protected!** 👻🎃
