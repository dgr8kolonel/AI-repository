# 🎌 Anime AI Discussion Hub

A beautiful web application that lets you search for anime using the MyAnimeList API and discuss them with an AI that understands characters, themes, and deeper meanings.

## ✨ Features

- **Anime Search**: Search and browse anime from MyAnimeList
- **AI-Powered Discussions**: Chat with AI about specific anime shows
- **Character Analysis**: AI can rate characters and analyze their development
- **Theme Identification**: AI identifies and discusses themes and symbolism
- **Beautiful UI**: Modern, responsive design with dark theme

## 🚀 Setup Instructions

### 1. Get Your FREE AI API Key

**Great news**: Both anime data AND AI chat use **FREE APIs**! 🎉

#### Choose ONE free AI provider:

**Option 1: Hugging Face (Recommended - Easiest)**
- Go to https://huggingface.co/settings/tokens
- Create a free account (no credit card needed!)
- Create a new token
- Copy your token

**Option 2: Groq (Very Fast!)**
- Go to https://console.groq.com/
- Sign up for free
- Get your API key

**Option 3: Together AI**
- Go to https://api.together.xyz/
- Sign up for free tier
- Get your API key

### 2. Configure the Application

Open `script.js` and update the `CONFIG` object at the top:

```javascript
const CONFIG = {
  // Jikan API - NO CONFIGURATION NEEDED! It's completely public.
  JIKAN_BASE_URL: 'https://api.jikan.moe/v4',
  
  // Choose your AI provider: 'huggingface', 'groq', or 'together'
  AI_PROVIDER: 'huggingface',
  
  // Add your FREE API key/token for the provider you chose above
  HUGGINGFACE_API_KEY: 'YOUR_HUGGINGFACE_TOKEN_HERE',  // Get at https://huggingface.co/settings/tokens
  // OR
  GROQ_API_KEY: 'YOUR_GROQ_API_KEY_HERE',              // Get at https://console.groq.com/
  // OR
  TOGETHER_API_KEY: 'YOUR_TOGETHER_API_KEY_HERE'       // Get at https://api.together.xyz/
};
```

**Note**: 
- Anime search works immediately without any keys!
- You only need ONE AI API key (choose Hugging Face for easiest setup)
- All options are FREE and don't require credit cards!

### 3. Run the Application

Simply open `index.html` in your web browser! No build process needed.

**Note**: For production use, you should run this through a local server to avoid CORS issues. You can use:
- VS Code Live Server extension
- Python: `python -m http.server 8000`
- Node.js: `npx serve .`

## 📁 Project Structure

```
api testing/
├── index.html      # Main HTML structure
├── style.css       # All styling
├── script.js       # Main JavaScript logic
└── README.md       # This file
```

## 🎯 How It Works

1. **Search Anime**: Type an anime name in the search box
2. **Select Anime**: Click on an anime card to see details
3. **Start Discussion**: Click "Start AI Discussion" button
4. **Chat with AI**: Ask questions about:
   - Characters and their development
   - Themes and symbolism
   - Plot analysis
   - Comparisons with other anime
   - Specific episodes or arcs

## 🔧 Customization

### Change AI Model
Edit `CONFIG.OPENAI_MODEL` in `script.js`:
- `gpt-4` - Most capable, more expensive
- `gpt-3.5-turbo` - Faster and cheaper
- `gpt-4-turbo` - Balanced option

### Use Different LLM Provider
You can modify the `sendMessageToAI` function to use:
- Anthropic Claude API
- Google Gemini API
- Local LLM (Ollama, etc.)

### Adjust AI Behavior
Edit the `buildSystemPrompt` function in `script.js` to change how the AI responds.

## ⚠️ Important Notes

- **API Keys**: Never commit your API keys to version control!
- **Jikan API**: Completely free and public! No API key needed. However, it has rate limits (3 requests/second, 60 requests/minute).
- **AI APIs**: All options are FREE:
  - **Hugging Face**: Free tier, no credit card needed. Models may take a moment to load on first use.
  - **Groq**: Very fast, free tier available. Great performance!
  - **Together AI**: Free tier available with good models.
- **Rate Limits**: 
  - Jikan: 3 requests/second, 60 requests/minute
  - Hugging Face: Check their free tier limits
  - Groq: Generous free tier
  - Together AI: Check their free tier limits
- **Costs**: All AI options listed are FREE! No credit card required.
- **CORS**: Some browsers may block direct API calls. Use a local server for development.

## 🐛 Troubleshooting

### "Rate limit reached"
- Jikan API has rate limits (3 requests/second). Wait a moment and try again.
- AI APIs also have rate limits. Wait a moment and try again.

### "Please add your [AI Provider] API key"
- Make sure you've added your API key/token in `script.js` (only needed for AI chat, not for searching anime)
- Make sure `AI_PROVIDER` matches the key you added (e.g., if using Hugging Face, set `AI_PROVIDER: 'huggingface'`)

### "Model is loading" (Hugging Face)
- Hugging Face models need to "wake up" on first use. Wait 10-30 seconds and try again.
- This is normal for free tier - models spin down when not in use.

### API Errors
- Check your internet connection
- Verify your API keys are correct
- Check browser console for detailed error messages

### CORS Errors
- Run the app through a local server instead of opening HTML directly

## 📝 License

Free to use and modify for personal projects!

## 🙏 Credits

- **Jikan API**: https://jikan.moe/ - Free, public API wrapping MyAnimeList data (no API key needed!)
- **MyAnimeList**: https://myanimelist.net/ - Source of anime data
- **Hugging Face**: https://huggingface.co/ - Free AI models (no credit card needed!)
- **Groq**: https://groq.com/ - Fast, free AI inference
- **Together AI**: https://together.ai/ - Free tier AI models
