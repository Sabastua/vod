# How to Verify Your .env File is Set Up Correctly

## ✅ Quick Check

Your `.env` file should:
1. Be located in: `vod-app/.env` (root folder, not in src/)
2. Contain these 7 variables:
   - EXPO_PUBLIC_FIREBASE_API_KEY
   - EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN
   - EXPO_PUBLIC_FIREBASE_PROJECT_ID
   - EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET
   - EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   - EXPO_PUBLIC_FIREBASE_APP_ID
   - EXPO_PUBLIC_GOOGLE_CLIENT_ID (can be empty)

## 📝 Correct Format

```env
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=vod-app-12345.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=vod-app-12345
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=vod-app-12345.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=987654321098
EXPO_PUBLIC_FIREBASE_APP_ID=1:987654321098:web:abc123def456ghi789
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

## ❌ Common Mistakes

1. **Quotes around values** - Don't use quotes:
   ```env
   # WRONG
   EXPO_PUBLIC_FIREBASE_API_KEY="AIzaSy..."
   
   # CORRECT
   EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
   ```

2. **Spaces around =** - No spaces:
   ```env
   # WRONG
   EXPO_PUBLIC_FIREBASE_API_KEY = AIzaSy...
   
   # CORRECT
   EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
   ```

3. **Wrong location** - Must be in root:
   ```
   ❌ vod-app/src/.env
   ❌ vod-app/config/.env
   ✅ vod-app/.env
   ```

4. **Missing EXPO_PUBLIC_ prefix** - Required for Expo:
   ```env
   # WRONG
   FIREBASE_API_KEY=...
   
   # CORRECT
   EXPO_PUBLIC_FIREBASE_API_KEY=...
   ```

## 🔍 How to Get Your Firebase Values

1. Go to: https://console.firebase.google.com/
2. Select your project
3. Click ⚙️ (gear icon) → **Project settings**
4. Scroll to **"Your apps"** section
5. Click on your **Web app** (or create one)
6. You'll see the config object - copy those values!

## 🧪 Test Your Setup

After creating/updating `.env`:

1. **Restart Expo server** (IMPORTANT!):
   ```bash
   # Stop current server (Ctrl+C)
   npm start
   ```

2. **Try to sign up** in your app
3. **Check Firebase Console** → Authentication → Users
4. If user appears → ✅ It's working!

## 🆘 Still Not Working?

1. **Double-check file name**: Must be exactly `.env` (not `.env.txt`)
2. **Restart Expo**: Always restart after changing `.env`
3. **Clear cache**: `npm start -- --clear`
4. **Check file encoding**: Should be UTF-8 (most editors default to this)

