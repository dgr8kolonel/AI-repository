// Simple proxy server to handle Hugging Face API calls (avoids CORS issues)
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Hugging Face proxy endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, model, token } = req.body;

    if (!token) {
      return res.status(400).json({ error: 'Token is required' });
    }

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Use a model that's available on Hugging Face Router
    // Try meta-llama/Llama-3.2-1B-Instruct or meta-llama/Llama-3.2-3B-Instruct
    const modelName = model || 'meta-llama/Llama-3.2-1B-Instruct';

    // Use the new Hugging Face router endpoint (OpenAI-compatible format)
    // The router uses /v1/chat/completions endpoint
    const response = await fetch(
      'https://router.huggingface.co/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: modelName,
          messages: [
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 503) {
        return res.status(503).json({ 
          error: 'Model is loading. Please wait a moment and try again.' 
        });
      }
      
      // Better error messages
      if (response.status === 404) {
        return res.status(404).json({ 
          error: `Model "${modelName}" not found or not available on Hugging Face Router. Try a different model like "meta-llama/Llama-3.2-1B-Instruct"` 
        });
      }
      
      return res.status(response.status).json({ 
        error: errorData.error?.message || errorData.error || `API error: ${response.status}` 
      });
    }

    const data = await response.json();
    
    // Handle OpenAI-compatible response format
    const generatedText = data.choices?.[0]?.message?.content || 
                         data.choices?.[0]?.text || 
                         'Sorry, I could not generate a response.';
    
    if (!generatedText || generatedText === 'Sorry, I could not generate a response.') {
      return res.status(500).json({ error: 'Unexpected response format from Hugging Face' });
    }

    res.json({ response: generatedText.trim() });
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on http://localhost:${PORT}`);
  console.log(`📝 Make sure to update script.js to use the proxy endpoint`);
});
