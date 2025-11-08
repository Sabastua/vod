# Firebase Setup - Step by Step Guide

Follow these steps carefully to set up Firebase for your VOD app.

## 📋 Prerequisites
- A Google account
- Node.js and npm installed
- Expo CLI installed (`npm install -g expo-cli`)

---

## Step 1: Create Firebase Project

### 1.1 Go to Firebase Console
1. Open your browser and go to: **https://console.firebase.google.com/**
2. Sign in with your Google account

### 1.2 Create New Project
1. Click **"Add project"** or **"Create a project"** button
2. Enter project name: **"VOD App"** (or any name you prefer)
3. Click **"Continue"**

### 1.3 Configure Project (Optional)
1. **Google Analytics**: You can enable or disable this (optional for now)
   - If enabled, select or create an Analytics account
   - If disabled, click "Not now"
2. Click **"Create project"**
3. Wait for project creation (takes 30-60 seconds)
4. Click **"Continue"** when ready

✅ **Checkpoint**: You should now see your Firebase project dashboard

---

## Step 2: Register Your Web App

### 2.1 Add Web App to Firebase
1. In Firebase Console, look for **"Add app"** or click the **Web icon** `</>`
2. Click on **Web** (`</>` icon)
3. Enter app nickname: **"VOD App Web"** (optional)
4. **DO NOT** check "Also set up Firebase Hosting" (we don't need it)
5. Click **"Register app"**

### 2.2 Copy Firebase Configuration
1. You'll see a code snippet with your Firebase config
2. **Copy these values** - you'll need them in Step 4:
   ```javascript
   apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
   authDomain: "your-project-id.firebaseapp.com"
   projectId: "your-project-id"
   storageBucket: "your-project-id.appspot.com"
   messagingSenderId: "123456789012"
   appId: "1:123456789012:web:abcdef1234567890"
   ```

✅ **Checkpoint**: You have your Firebase configuration values

---

## Step 3: Enable Authentication Methods

### 3.1 Enable Email/Password Authentication
1. In Firebase Console, click **"Authentication"** in the left sidebar
2. If you see "Get started", click it
3. Click on the **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. Toggle **"Enable"** to **ON**
6. Click **"Save"**

### 3.2 Enable Google Sign-In (Optional)
1. Still in **"Sign-in method"** tab
2. Click on **"Google"**
3. Toggle **"Enable"** to **ON**
4. Enter your **Project support email** (your email)
5. Click **"Save"**
6. **Note**: You'll need to configure OAuth client ID later (Step 6)

✅ **Checkpoint**: Email/Password authentication is enabled

---

## Step 4: Create .env File

### 4.1 Create .env File
1. Open your project in a code editor
2. In the `vod-app` folder, create a new file named `.env`
3. **Important**: The file must be named exactly `.env` (with the dot at the beginning)

### 4.2 Copy Template
1. Copy the contents from `.env.example` file
2. Paste into your new `.env` file

### 4.3 Fill in Firebase Values
Replace the placeholder values with your actual Firebase config from Step 2.2:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
EXPO_PUBLIC_GOOGLE_CLIENT_ID=leave_empty_for_now
```

**Example** (with real-looking values):
```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=vod-app-12345.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=vod-app-12345
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=vod-app-12345.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321098
EXPO_PUBLIC_FIREBASE_APP_ID=1:987654321098:web:abc123def456ghi789
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

✅ **Checkpoint**: Your `.env` file is created with Firebase config

---

## Step 5: Verify .env File Setup

### 5.1 Check File Location
- Your `.env` file should be in: `vod-app/.env`
- **NOT** in `vod-app/src/.env`
- **NOT** in any subfolder

### 5.2 Verify File Format
- No spaces around the `=` sign
- No quotes around values (unless the value itself contains spaces)
- Each variable on its own line
- No empty lines with just spaces

### 5.3 Add to .gitignore (Important!)
1. Check if you have a `.gitignore` file in `vod-app` folder
2. If not, create one
3. Add this line to `.gitignore`:
   ```
   .env
   ```
4. This prevents committing your secrets to Git!

✅ **Checkpoint**: `.env` file is properly formatted and secured

---

## Step 6: Test Firebase Connection

### 6.1 Install Dependencies (if not done)
```bash
cd vod-app
npm install
```

### 6.2 Restart Expo Server
```bash
npm start
```
**Important**: After creating/updating `.env` file, you MUST restart Expo server!

### 6.3 Test Authentication
1. Open the app in Expo Go or emulator
2. Try to sign in with email/password
3. Check Firebase Console > Authentication > Users
4. If a user appears, Firebase is working! ✅

---

## Step 7: (Optional) Set Up Google Sign-In

### 7.1 Get Google OAuth Client ID
1. Go to **Google Cloud Console**: https://console.cloud.google.com/
2. Make sure you select your **Firebase project** (same name)
3. Go to **APIs & Services** > **Credentials**
4. Click **"Create Credentials"** > **"OAuth client ID"**
5. If prompted, configure OAuth consent screen first:
   - User Type: **External** (for testing)
   - App name: **"VOD App"**
   - User support email: Your email
   - Developer contact: Your email
   - Click **"Save and Continue"** through the steps
6. Back to OAuth client ID:
   - Application type: **Web application**
   - Name: **"VOD App Web Client"**
   - Authorized redirect URIs: 
     - `https://auth.expo.io/@your-username/vod-app`
     - Or: `exp://localhost:8081` (for development)
   - Click **"Create"**
7. **Copy the Client ID** (looks like: `123456789-abc.apps.googleusercontent.com`)

### 7.2 Add to .env File
Add the Client ID to your `.env` file:
```env
EXPO_PUBLIC_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
```

### 7.3 Configure Firebase
1. Go back to Firebase Console
2. Authentication > Sign-in method > Google
3. Add the OAuth client ID you just created
4. Click **"Save"**

---

## Step 8: Verify Everything Works

### 8.1 Check Firebase Config
Your `config/firebaseConfig.ts` should automatically read from `.env` file.

### 8.2 Test Email/Password Sign-Up
1. In your app, try creating an account
2. Check Firebase Console > Authentication > Users
3. You should see the new user

### 8.3 Test Sign-In
1. Sign out
2. Sign in with the same credentials
3. Should work without errors

---

## 🐛 Troubleshooting

### Problem: "Invalid API key"
**Solution**: 
- Check your `.env` file has correct values
- Restart Expo server after changing `.env`
- Make sure variable names start with `EXPO_PUBLIC_`

### Problem: "Firebase: Error (auth/network-request-failed)"
**Solution**:
- Check internet connection
- Verify Firebase project is active
- Check API key restrictions in Google Cloud Console

### Problem: Environment variables not loading
**Solution**:
- Make sure file is named exactly `.env` (not `.env.txt`)
- Restart Expo server: `npm start`
- Clear cache: `npm start -- --clear`

### Problem: Can't find .env file
**Solution**:
- Make sure it's in `vod-app/.env` (root of project)
- Some editors hide files starting with `.` - enable "Show hidden files"

---

## ✅ Final Checklist

- [ ] Firebase project created
- [ ] Web app registered in Firebase
- [ ] Firebase config values copied
- [ ] `.env` file created in `vod-app` folder
- [ ] All Firebase values filled in `.env`
- [ ] `.env` added to `.gitignore`
- [ ] Email/Password auth enabled in Firebase
- [ ] Expo server restarted
- [ ] Test sign-up works
- [ ] Test sign-in works

---

## 📝 Next Steps

Once Firebase is set up:
1. Test authentication in your app
2. (Optional) Set up Google Sign-In
3. Add user profile features
4. Implement email verification
5. Add password reset functionality

---

## 🔒 Security Reminders

- ✅ Never commit `.env` file to Git
- ✅ Never share your Firebase API keys publicly
- ✅ Use environment variables for all sensitive data
- ✅ Enable Firebase App Check for production
- ✅ Set up Firebase Security Rules

---

**Need Help?** Check the Firebase documentation: https://firebase.google.com/docs

