# Firebase Setup Checklist - Let's Complete It Together! ✅

## Step 1: Verify .env File Location ✅

Your `.env` file should be here:
```
F:\projects\vod\vod-app\.env
```

**Check if it exists:**
- Open `vod-app` folder in your file explorer
- Look for a file named `.env` (might be hidden)
- If you don't see it, create it now (see CREATE_ENV_GUIDE.md)

---

## Step 2: Get Your Firebase Config Values 🔑

### 2.1 Go to Firebase Console
1. Open: https://console.firebase.google.com/
2. Sign in with Google
3. Select your project (or create one if you haven't)

### 2.2 Get Web App Config
1. Click **⚙️ (gear icon)** → **Project settings**
2. Scroll down to **"Your apps"** section
3. If you see a Web app, click on it
4. If not, click **"Add app"** → **Web icon `</>`** → Register

### 2.3 Copy These 6 Values
You'll see something like this - **COPY THESE VALUES**:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",                    ← COPY THIS
  authDomain: "vod-app.firebaseapp.com",   ← COPY THIS
  projectId: "vod-app",                    ← COPY THIS
  storageBucket: "vod-app.appspot.com",    ← COPY THIS
  messagingSenderId: "123456789",          ← COPY THIS
  appId: "1:123456789:web:abc123"          ← COPY THIS
};
```

---

## Step 3: Fill in Your .env File 📝

Open your `.env` file and replace the placeholders:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=paste_your_apiKey_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=paste_your_authDomain_here
EXPO_PUBLIC_FIREBASE_PROJECT_ID=paste_your_projectId_here
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=paste_your_storageBucket_here
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=paste_your_messagingSenderId_here
EXPO_PUBLIC_FIREBASE_APP_ID=paste_your_appId_here
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

**Example** (what it should look like with real values):
```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=vod-app-12345.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=vod-app-12345
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=vod-app-12345.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321098
EXPO_PUBLIC_FIREBASE_APP_ID=1:987654321098:web:abc123def456ghi789
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

**Important:**
- ❌ NO quotes around values
- ❌ NO spaces around `=`
- ✅ One variable per line
- ✅ Save the file after editing

---

## Step 4: Enable Authentication in Firebase 🔐

### 4.1 Enable Email/Password
1. In Firebase Console, click **"Authentication"** (left sidebar)
2. Click **"Get started"** (if first time)
3. Click **"Sign-in method"** tab
4. Click **"Email/Password"**
5. Toggle **"Enable"** to **ON**
6. Click **"Save"**

### 4.2 (Optional) Enable Google
1. Still in "Sign-in method" tab
2. Click **"Google"**
3. Toggle **"Enable"** to **ON**
4. Enter your email as support email
5. Click **"Save"**

---

## Step 5: Test Your Setup 🧪

### 5.1 Restart Expo Server
```bash
# Stop current server (Ctrl+C if running)
npm start
```

**IMPORTANT:** Always restart Expo after changing `.env` file!

### 5.2 Test Sign Up
1. Open your app in Expo Go or emulator
2. Try to create an account with email/password
3. Check Firebase Console → Authentication → Users
4. If you see the new user → ✅ **SUCCESS!**

---

## ✅ Final Verification

Check these:

- [ ] `.env` file exists in `vod-app/.env`
- [ ] All 6 Firebase values filled in (not "your_xxx_here")
- [ ] Email/Password auth enabled in Firebase
- [ ] Expo server restarted
- [ ] Can create new user account
- [ ] User appears in Firebase Console

---

## 🆘 Common Issues & Fixes

### Issue: "Invalid API key"
**Fix:**
- Check `.env` file has correct values (no typos)
- Restart Expo server
- Make sure no quotes around values

### Issue: "Can't find .env"
**Fix:**
- File must be in `vod-app/.env` (root folder)
- Name must be exactly `.env` (not `.env.txt`)
- Enable "Show hidden files" in your editor

### Issue: "Auth not working"
**Fix:**
- Check Firebase Console → Authentication is enabled
- Verify Email/Password is toggled ON
- Check `.env` values are correct

---

## 📞 Next Steps After Setup

Once Firebase is working:
1. ✅ Test sign up
2. ✅ Test sign in
3. ✅ Test sign out
4. (Optional) Set up Google Sign-In
5. Add user profile features

---

**Need help?** Check:
- `FIREBASE_STEP_BY_STEP.md` - Detailed guide
- `QUICK_FIREBASE_SETUP.md` - Quick reference
- `VERIFY_ENV.md` - Verify your .env file

