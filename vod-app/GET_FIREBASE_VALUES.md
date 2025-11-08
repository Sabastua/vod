# How to Get Your Firebase Values - Visual Guide

## ✅ Good News!
Your `.env` file is now in the correct location: `vod-app/.env`

Now we just need to fill it with your Firebase configuration values.

---

## 📍 Step-by-Step: Get Firebase Config

### Step 1: Go to Firebase Console
1. Open browser: **https://console.firebase.google.com/**
2. Sign in with your Google account
3. **Select your project** (or create one if you haven't)

### Step 2: Get Project Settings
1. Look for the **⚙️ (gear icon)** in the left sidebar
2. Click it → Select **"Project settings"**

### Step 3: Find Your Web App Config
1. Scroll down to **"Your apps"** section
2. You'll see apps listed (iOS, Android, Web)
3. **If you see a Web app** (`</>` icon):
   - Click on it
   - You'll see the config code
4. **If you DON'T see a Web app**:
   - Click **"Add app"** button
   - Click the **Web icon** `</>`
   - Enter nickname: "VOD App Web" (optional)
   - **DO NOT** check "Firebase Hosting"
   - Click **"Register app"**
   - You'll see the config code

### Step 4: Copy the Values
You'll see something like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz",
  authDomain: "vod-app-12345.firebaseapp.com",
  projectId: "vod-app-12345",
  storageBucket: "vod-app-12345.appspot.com",
  messagingSenderId: "987654321098",
  appId: "1:987654321098:web:abc123def456ghi789"
};
```

**Copy each value** and match it to your `.env` file:

| Firebase Config | .env Variable |
|----------------|---------------|
| `apiKey: "AIza..."` | `EXPO_PUBLIC_FIREBASE_API_KEY=AIza...` |
| `authDomain: "...firebaseapp.com"` | `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...firebaseapp.com` |
| `projectId: "..."` | `EXPO_PUBLIC_FIREBASE_PROJECT_ID=...` |
| `storageBucket: "...appspot.com"` | `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...appspot.com` |
| `messagingSenderId: "..."` | `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...` |
| `appId: "1:...:web:..."` | `EXPO_PUBLIC_FIREBASE_APP_ID=1:...:web:...` |

---

## 📝 Example: What Your .env Should Look Like

**Before** (empty):
```env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
...
```

**After** (filled in):
```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=vod-app-12345.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=vod-app-12345
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=vod-app-12345.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321098
EXPO_PUBLIC_FIREBASE_APP_ID=1:987654321098:web:abc123def456ghi789
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

---

## ⚠️ Important Rules

1. **NO quotes** around values:
   ```env
   # ❌ WRONG
   EXPO_PUBLIC_FIREBASE_API_KEY="AIzaSy..."
   
   # ✅ CORRECT
   EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
   ```

2. **NO spaces** around `=`:
   ```env
   # ❌ WRONG
   EXPO_PUBLIC_FIREBASE_API_KEY = AIzaSy...
   
   # ✅ CORRECT
   EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
   ```

3. **Copy the ENTIRE value** (some are long!)

---

## ✅ After Filling In

1. **Save** the `.env` file
2. **Restart Expo server**:
   ```bash
   npm start
   ```
3. **Test** by trying to sign up in your app

---

## 🆘 Can't Find Firebase Console?

1. Go to: https://console.firebase.google.com/
2. If you don't have a project, click **"Add project"**
3. Follow the setup wizard
4. Then come back to get the config values

---

## 📞 Next Steps

Once you've filled in the `.env` file:
1. Enable Authentication in Firebase (see FIREBASE_CHECKLIST.md)
2. Test the app
3. Verify users can sign up

Need help? Let me know what step you're on!

