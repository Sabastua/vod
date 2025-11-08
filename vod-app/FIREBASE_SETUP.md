# Firebase Authentication Setup Guide

## Step-by-Step Firebase Configuration

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter your project name (e.g., "VOD App")
4. Click **"Continue"**
5. (Optional) Enable Google Analytics - you can skip this for now
6. Click **"Create project"**
7. Wait for the project to be created, then click **"Continue"**

### Step 2: Register Your App

#### For Android:
1. In Firebase Console, click the **Android icon** (or "Add app")
2. Enter your Android package name: `com.yourcompany.vodapp`
   - This should match the `package` in `app.json`
3. Enter app nickname (optional): "VOD App Android"
4. Click **"Register app"**
5. Download the `google-services.json` file
6. Place it in: `vod-app/android/app/google-services.json`
   - Note: You'll need to create the `android` folder if using Expo managed workflow

#### For iOS:
1. In Firebase Console, click the **iOS icon**
2. Enter your iOS bundle ID: `com.yourcompany.vodapp`
   - This should match the `bundleIdentifier` in `app.json`
3. Enter app nickname (optional): "VOD App iOS"
4. Click **"Register app"**
5. Download the `GoogleService-Info.plist` file
6. Place it in: `vod-app/ios/GoogleService-Info.plist`
   - Note: You'll need to create the `ios` folder if using Expo managed workflow

### Step 3: Enable Authentication Methods

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **"Get started"** if you haven't enabled it
3. Click on the **"Sign-in method"** tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle **"Enable"** to ON
   - Click **"Save"**
5. Enable **Google Sign-In**:
   - Click on "Google"
   - Toggle **"Enable"** to ON
   - Enter your project support email
   - Click **"Save"**
   - For iOS: Add your OAuth client ID (you'll get this from Google Cloud Console)
   - For Android: The SHA-1 certificate fingerprint (we'll get this later)

### Step 4: Get Firebase Configuration

1. In Firebase Console, click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click on your app (or the web icon `</>` for web config)
5. Copy the Firebase configuration object:
   ```javascript
   {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT_ID.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   }
   ```

### Step 5: Configure OAuth for Google Sign-In

#### For Web/Expo:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your Firebase project
3. Go to **APIs & Services** > **Credentials**
4. Under **OAuth 2.0 Client IDs**, find or create a Web client
5. Add authorized redirect URIs:
   - For Expo: `https://auth.expo.io/@your-username/vod-app`
   - Or use the redirect URI provided by Expo AuthSession

### Step 6: Install Firebase Packages

Run these commands in your project directory:

```bash
cd vod-app
npm install firebase @react-native-async-storage/async-storage
npx expo install expo-auth-session expo-crypto
```

### Step 7: Environment Variables (Recommended)

Create a `.env` file in the `vod-app` directory:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

**Important:** 
- For Expo, use `EXPO_PUBLIC_` prefix for environment variables
- Add `.env` to `.gitignore` to keep your keys secure
- Never commit your Firebase config to version control

### Step 8: Update app.json for Expo

Add the following to your `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "android": {
            "googleServicesFile": "./google-services.json"
          },
          "ios": {
            "googleServicesFile": "./GoogleService-Info.plist"
          }
        }
      ]
    ]
  }
}
```

### Step 9: Get Android SHA-1 Certificate (For Google Sign-In)

#### For Development:
```bash
# On Windows (PowerShell)
cd android
.\gradlew signingReport

# On Mac/Linux
cd android
./gradlew signingReport
```

Look for `SHA1:` in the output and add it to Firebase Console:
1. Go to Firebase Console > Project Settings
2. Scroll to "Your apps" > Android app
3. Click "Add fingerprint"
4. Paste the SHA-1 hash

### Step 10: Test Your Setup

1. Run your app: `npm start`
2. Try signing in with email/password
3. Try signing in with Google
4. Check Firebase Console > Authentication > Users to see registered users

## Troubleshooting

### Common Issues:

1. **"Firebase: Error (auth/network-request-failed)"**
   - Check your internet connection
   - Verify Firebase config is correct

2. **"Google Sign-In not working"**
   - Verify SHA-1 certificate is added to Firebase
   - Check OAuth client IDs are configured
   - Ensure redirect URIs are correct

3. **"Module not found" errors**
   - Run `npm install` again
   - Clear cache: `npx expo start -c`

4. **"Invalid API key"**
   - Verify your Firebase config in `.env` or `firebaseConfig.ts`
   - Check API restrictions in Google Cloud Console

## Security Best Practices

1. ✅ Never commit Firebase config files to Git
2. ✅ Use environment variables for sensitive data
3. ✅ Enable Firebase App Check for production
4. ✅ Set up Firebase Security Rules
5. ✅ Use Firebase Admin SDK for server-side operations
6. ✅ Enable email verification for email/password auth
7. ✅ Implement proper error handling

## Next Steps

After setup:
- Implement user profile management
- Add email verification
- Set up password reset functionality
- Implement sign-out
- Add user persistence (already handled by Firebase)


