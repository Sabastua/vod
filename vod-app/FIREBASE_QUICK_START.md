# Firebase Authentication - Quick Start Guide

## ✅ What's Been Implemented

1. **Firebase Configuration** (`config/firebaseConfig.ts`)
   - Firebase app initialization
   - Auth with AsyncStorage persistence

2. **Authentication Service** (`services/authService.ts`)
   - Email/Password sign up
   - Email/Password sign in
   - Google Sign-In
   - Password reset
   - Sign out
   - Error handling

3. **Auth Context** (`contexts/AuthContext.tsx`)
   - Global auth state management
   - Automatic auth state persistence

4. **Updated LoginScreen**
   - Integrated Firebase authentication
   - Error handling and display
   - Password reset functionality

5. **Updated Navigation**
   - Uses Firebase auth state
   - Automatic redirect based on auth status

## 🚀 Installation Steps

### 1. Install Dependencies

```bash
cd vod-app
npm install
```

The following packages are already added to `package.json`:
- `firebase` - Firebase SDK
- `@react-native-async-storage/async-storage` - For auth persistence
- `expo-auth-session` - For Google OAuth
- `expo-crypto` - For secure random state generation

### 2. Set Up Firebase Project

Follow the detailed guide in `FIREBASE_SETUP.md` or:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"
   - Enable "Google"

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Get your Firebase config from Firebase Console:
   - Project Settings > Your apps > Web app (or create one)
   - Copy the config values

3. Fill in `.env`:
   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
   EXPO_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
   ```

### 4. Update Firebase Config (if not using .env)

If you prefer not to use environment variables, edit `config/firebaseConfig.ts` directly:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  // ... etc
};
```

### 5. Run the App

```bash
npm start
```

## 📝 Important Notes

### Google Sign-In Setup

For Google Sign-In to work properly:

1. **Get OAuth Client ID:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Select your Firebase project
   - Go to APIs & Services > Credentials
   - Create OAuth 2.0 Client ID (Web application)
   - Add authorized redirect URIs:
     - For Expo: `https://auth.expo.io/@your-username/vod-app`
     - Or use: `exp://localhost:8081` (for development)

2. **Add to Firebase:**
   - Firebase Console > Authentication > Sign-in method > Google
   - Add the OAuth client ID

3. **For Production:**
   - You'll need to configure proper redirect URIs
   - Add SHA-1 certificate fingerprints for Android
   - Configure bundle IDs for iOS

### Testing

1. **Email/Password:**
   - Create an account via the sign-up flow (you may need to add this)
   - Or create a test user in Firebase Console

2. **Google Sign-In:**
   - Click "Continue with Google"
   - Select your Google account
   - Grant permissions

## 🔧 Troubleshooting

### "Firebase: Error (auth/network-request-failed)"
- Check internet connection
- Verify Firebase config is correct
- Check Firebase project is active

### "Invalid API key"
- Verify `.env` file has correct values
- Restart Expo server after changing `.env`
- Check API key restrictions in Google Cloud Console

### Google Sign-In not working
- Verify OAuth client ID is correct
- Check redirect URIs are configured
- For Android: Add SHA-1 certificate fingerprint
- For iOS: Configure bundle ID properly

### Auth state not persisting
- Check AsyncStorage is installed
- Verify Firebase auth persistence is enabled
- Clear app data and try again

## 📚 Next Steps

1. **Add Sign-Up Screen:**
   - Create a registration form
   - Use `signUpWithEmail` from `authService.ts`

2. **Add Email Verification:**
   - Send verification email after sign-up
   - Check email verification status

3. **Update Profile Screen:**
   - Display user info from `useAuth()` hook
   - Add sign-out functionality

4. **Add Protected Routes:**
   - Already implemented via navigation
   - Can add more granular protection if needed

## 🔐 Security Best Practices

1. ✅ Never commit `.env` file to Git
2. ✅ Use environment variables for sensitive data
3. ✅ Enable Firebase App Check for production
4. ✅ Set up Firebase Security Rules
5. ✅ Implement email verification
6. ✅ Add rate limiting for auth attempts

## 📖 Files Created/Modified

- ✅ `config/firebaseConfig.ts` - Firebase initialization
- ✅ `services/authService.ts` - Auth functions
- ✅ `contexts/AuthContext.tsx` - Auth state management
- ✅ `screens/LoginScreen.tsx` - Updated with Firebase
- ✅ `navigation/AppNavigator.tsx` - Uses auth state
- ✅ `App.tsx` - Wrapped with AuthProvider
- ✅ `package.json` - Added Firebase dependencies
- ✅ `.env.example` - Environment variables template
- ✅ `FIREBASE_SETUP.md` - Detailed setup guide

