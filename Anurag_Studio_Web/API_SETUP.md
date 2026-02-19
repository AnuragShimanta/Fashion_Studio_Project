# API Setup Instructions

## Quick Start

1. **Open the `.env` file** in this directory
2. **Add your API key** to the appropriate field
3. **Set `ACTIVE_API`** to choose which service to use
4. **Save the file**
5. **Restart the application**

---

## Getting API Keys

### OpenAI (GPT-4, GPT-3.5)
1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key and paste it in `.env` as `OPENAI_API_KEY`
5. **Cost:** Pay-per-use (~$0.03 per 1K tokens for GPT-4)

### Anthropic (Claude)
1. Go to https://console.anthropic.com/
2. Sign in or create an account
3. Navigate to API Keys section
4. Create a new key
5. Copy and paste it in `.env` as `ANTHROPIC_API_KEY`
6. **Cost:** Pay-per-use (~$0.015 per 1K tokens for Claude 3.5 Sonnet)

### Google Gemini
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy and paste it in `.env` as `GOOGLE_API_KEY`
5. **Cost:** Free tier available, then pay-per-use

### Local LLM (Free Option)
1. Install Ollama: https://ollama.ai/download
2. Run: `ollama pull llama2` (or any other model)
3. Set `ACTIVE_API=local` in `.env`
4. **Cost:** FREE (runs on your computer)
5. **Note:** Slower than cloud APIs, requires good hardware

---

## Configuration

Edit `.env` file:

```env
# Example: Using OpenAI
OPENAI_API_KEY=sk-proj-abc123...
ACTIVE_API=openai
OPENAI_MODEL=gpt-4

# Example: Using Claude
ANTHROPIC_API_KEY=sk-ant-abc123...
ACTIVE_API=anthropic
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022

# Example: Using Gemini
GOOGLE_API_KEY=AIza...
ACTIVE_API=gemini
GEMINI_MODEL=gemini-pro

# Example: Using Local LLM
ACTIVE_API=local
LOCAL_API_URL=http://localhost:11434
LOCAL_MODEL=llama2
```

---

## Security Notes

⚠️ **IMPORTANT:**
- **NEVER** share your `.env` file
- **NEVER** commit `.env` to git (it's in `.gitignore`)
- **NEVER** post API keys publicly
- If a key is exposed, **delete it immediately** and create a new one

✅ **Safe to share:**
- `.env.example` (template without actual keys)
- All other project files

---

## Testing

After adding your API key:

1. Open the app in your browser
2. Enter keywords like "Gothic Monsoon"
3. Click "✨ Magic Generate"
4. The narratives should now be **AI-generated** and unique every time!

---

## Troubleshooting

**Error: "API key not found"**
- Make sure `.env` file exists in the project root
- Check that the key is properly formatted (no extra spaces)
- Restart the application

**Error: "Invalid API key"**
- Verify the key is correct
- Check if the key has been deleted or expired
- Generate a new key from the provider's dashboard

**Slow responses**
- Cloud APIs: Check your internet connection
- Local LLM: This is normal, local models are slower

---

## Cost Estimates

For generating one collection (1 narrative):

- **OpenAI GPT-4:** ~$0.05 - $0.10
- **Claude 3.5 Sonnet:** ~$0.03 - $0.06
- **Google Gemini:** ~$0.01 - $0.03 (or free tier)
- **Local LLM:** FREE

Most users spend **$5-10/month** for regular use.
