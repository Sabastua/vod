# Quick Firebase Setup - Quick Reference

## 🚀 Fast Setup (5 minutes)

### Step 1: Create Firebase Project
1. Go to: https://console.firebase.google.com/
2. Click "Add project"
3. Name: "VOD App"
4. Click through setup (skip Analytics if you want)
5. Click "Continue"

### Step 2: Add Web App
1. Click Web icon `</>`
2. Register app (don't check Firebase Hosting)
3. **COPY THE CONFIG VALUES** - you'll need them!

### Step 3: Enable Auth
1. Click "Authentication" > "Get started"
2. "Sign-in method" tab
3. Enable "Email/Password" → Toggle ON → Save
4. (Optional) Enable "Google" → Toggle ON → Save

### Step 4: Create .env File
1. In `vod-app` folder, create file named `.env`
2. Copy this template and fill in your values:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_from_step_2
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

### Step 5: Test
```bash
npm start
```
Restart Expo after creating .env file!

---

## 📍 Where to Find Firebase Config

**Firebase Console** → **Project Settings** (⚙️ icon) → **Your apps** → **Web app**

You'll see:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",           ← EXPO_PUBLIC_FIREBASE_API_KEY
  authDomain: "...",            ← EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
  projectId: "...",             ← EXPO_PUBLIC_FIREBASE_PROJECT_ID
  storageBucket: "...",         ← EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
  messagingSenderId: "...",     ← EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
  appId: "1:..."                ← EXPO_PUBLIC_FIREBASE_APP_ID
};
```

---

## ✅ Verification Checklist

- [ ] `.env` file exists in `vod-app/` folder
- [ ] All 6 Firebase values filled in
- [ ] No quotes around values in .env
- [ ] Expo server restarted
- [ ] Can sign up new user
- [ ] User appears in Firebase Console > Authentication > Users

---

## 🆘 Quick Fixes

**"Invalid API key"** → Restart Expo: `npm start`

**"Can't find .env"** → Make sure it's `vod-app/.env` (not in src/)

**"Auth not working"** → Check Firebase Console > Authentication is enabled

---

For detailed instructions, see: `FIREBASE_STEP_BY_STEP.md`

