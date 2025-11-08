# How to Create Your .env File - Step by Step

## 📍 Where to Create It

The `.env` file **MUST** be in the root of your project:
```
vod-app/
  ├── .env          ← CREATE IT HERE (root folder)
  ├── App.tsx
  ├── package.json
  ├── src/
  ├── config/
  └── ...
```

## 🛠️ Method 1: Using VS Code / Code Editor

1. **Open** `vod-app` folder in your code editor
2. **Right-click** in the file explorer (left sidebar)
3. **New File**
4. **Name it exactly**: `.env` (with the dot at the beginning)
5. **Paste** this template:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_GOOGLE_CLIENT_ID=
```

6. **Replace** the placeholder values with your Firebase config
7. **Save** the file

## 🛠️ Method 2: Using Command Line (PowerShell)

1. **Open PowerShell** in the `vod-app` folder
2. **Run** this command:

```powershell
New-Item -Path .env -ItemType File
```

3. **Open** the file in your editor:
```powershell
notepad .env
```

4. **Paste** the template and fill in values
5. **Save** and close

## 🛠️ Method 3: Using Windows Explorer

1. **Open** `vod-app` folder in Windows Explorer
2. **Right-click** → **New** → **Text Document**
3. **Rename** it to `.env` (you may need to enable "Show file extensions" first)
4. Windows will warn you - click **"Yes"**
5. **Open** with Notepad or your code editor
6. **Paste** template and fill in values
7. **Save**

## ⚠️ Important Notes

### File Name Must Be Exact
- ✅ `.env` (correct)
- ❌ `.env.txt` (wrong)
- ❌ `env` (wrong)
- ❌ `.env file` (wrong)

### File Location Must Be Correct
- ✅ `F:\projects\vod\vod-app\.env` (correct)
- ❌ `F:\projects\vod\vod-app\src\.env` (wrong)
- ❌ `F:\projects\vod\.env` (wrong)

### File Format
- No quotes around values
- No spaces around `=`
- One variable per line
- Must start with `EXPO_PUBLIC_`

## ✅ Verify It Was Created

Run this in PowerShell (in vod-app folder):
```powershell
Test-Path .env
```

Should return: `True`

Or check file contents:
```powershell
Get-Content .env
```

## 🔄 After Creating .env

1. **Restart Expo server**:
   ```bash
   # Stop current (Ctrl+C)
   npm start
   ```

2. **Test** by trying to sign up in your app

## 🆘 Troubleshooting

**"File not found"**:
- Make sure you're in `vod-app` folder (not `vod` or `src`)
- Check file name is exactly `.env` (some editors hide the dot)

**"Can't see the file"**:
- Enable "Show hidden files" in your editor
- In VS Code: File → Preferences → Settings → Search "files.exclude" → Remove `.env` if listed

**"Values not loading"**:
- Restart Expo server
- Check variable names start with `EXPO_PUBLIC_`
- No typos in variable names

