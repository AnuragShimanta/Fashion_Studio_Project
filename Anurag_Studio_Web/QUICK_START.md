# 🚀 Quick Start Guide - Gemini API Integration

## Setup Steps

### 1. Get Your Gemini API Key
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

### 2. Add API Key to .env File
1. Open `.env` file in this directory
2. Find the line: `GOOGLE_API_KEY=`
3. Paste your API key after the `=`
4. Save the file

Example:
```
GOOGLE_API_KEY=AIzaSyAbc123YourActualKeyHere
```

### 3. Install Dependencies
Open terminal in this directory and run:
```bash
npm install
```

### 4. Start the Server
```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
📡 API endpoint: http://localhost:3000/api/generate-narrative
🔑 Gemini API: ✅ Configured
```

### 5. Open the App
Open your browser and go to:
```
http://localhost:3000
```

### 6. Test It!
1. Enter keywords like "Gothic Monsoon"
2. Click "✨ Magic Generate"
3. Watch as Gemini creates a **unique, AI-generated narrative** every time!

---

## What Changed?

### Before (Hardcoded):
- 3 pre-written story variations per theme
- Stories repeat after 3 generations

### After (AI-Powered):
- **Completely unique** narrative every time
- **Never repeats** - infinite variety
- Stories adapt to **your exact keywords**
- More creative and unexpected combinations

---

## Troubleshooting

**Error: "API key not found"**
- Make sure you added your key to `.env`
- Restart the server after adding the key

**Error: "Cannot find module"**
- Run `npm install` to install dependencies

**Port 3000 already in use**
- Change `PORT=3000` to `PORT=3001` in `.env`
- Or stop the other process using port 3000

**API not responding**
- Check your internet connection
- Verify your API key is valid
- App will fallback to hardcoded narratives if API fails

---

## Cost

Google Gemini API pricing:
- **Free tier**: 60 requests per minute
- **Paid**: ~$0.01 - $0.03 per generation

Most users stay within the free tier! 🎉

---

## Files Created

- `package.json` - Node.js dependencies
- `server.js` - Backend server with Gemini API
- `.env` - Your API keys (keep this private!)
- `.gitignore` - Protects .env from git
- `QUICK_START.md` - This file

---

## Need Help?

Check `API_SETUP.md` for detailed instructions and troubleshooting.
