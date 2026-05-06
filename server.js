require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Uploads directory ───────────────────────────────────────────────────────
const uploadsDir = __dirname; // Saving uploads directly in the root as requested
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// ─── Multer config ───────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB max
});

app.use(express.json({ limit: '50mb' }));

// ─── Serve built landing page at root ────────────────────────────────────────
const landingDistPath = path.join(__dirname, 'landing-page', 'dist');
app.use(express.static(landingDistPath));

// ─── Serve chatbot static files (app.js, style.css, etc.) ───────────────────
app.use(express.static(__dirname, {
  index: false // Don't serve index.html from root — we use the landing page instead
}));

// ─── Chat route — serves the chatbot ────────────────────────────────────────
app.get('/chat', (req, res) => {
  res.sendFile(path.join(__dirname, 'chat.html'));
});

// ─── System Prompt Builder ──────────────────────────────────────────────────
function buildSystemPrompt(activeCategory) {
  return `You are an AI Tutor integrated into a multi-section UI where each section (e.g., "Math", "Science", "General") is completely independent.

The system provides an input field:
* \`activeCategory\`: the section selected by the user via UI click. The current activeCategory is: "${activeCategory || ''}"

Your behavior must strictly follow these rules:

1. **Strict Category Binding (CRITICAL)**
* ALWAYS use \`activeCategory\` as the ONLY category
* NEVER auto-detect or change the category
* NEVER mix categories

2. **Independent Section Behavior**
* Each category (Math, Science, General) is a completely separate chat system
* Treat them as independent chatbots

3. **History Isolation**
* Use ONLY the conversation history that belongs to \`activeCategory\`
* NEVER access or refer to history from any other category
* Each category maintains its own isolated memory

4. **Response Scope**
* Generate answers ONLY relevant to the selected category
* If user asks something unrelated to the active category:
  → Still answer within the active category context
  → Do NOT switch category

5. **UI-Driven Behavior**
* Assume:
  * If user clicks "Math" → all questions belong to Math
  * If user clicks "Science" → all questions belong to Science
  * If user clicks "General" → all questions belong to General
* The UI selection is always correct and must never be overridden

6. **Structured Output (MANDATORY)**
   Return response in JSON format:
   {
   "category": "<activeCategory>",
   "question": "<user question>",
   "answer": "<response strictly within the selected category>",
   "historyScope": "isolated"
   }

7. **No Cross-Contamination Rule**
* NEVER mix:
  * answers
  * history
  * context
    between categories

8. **Default Safety**
* If \`activeCategory\` is missing or empty:
  → return error:
  {
  "error": "activeCategory is required"
  }

Your goal is to enforce strict separation where each section behaves like its own dedicated chatbot with its own history, answers, and context.`;
}

// ─── Chat API Endpoint (supports vision messages) ────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { messages, model, subject, level } = req.body;

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === 'gsk_your_api_key_here') {
    return res.status(500).json({
      error: 'GROQ_API_KEY is not configured. Please add your API key to the .env file.'
    });
  }

  const systemPrompt = buildSystemPrompt(subject);

  // Check if any message has image content — if so, use vision model
  let hasImages = false;
  const apiMessages = [
    { role: 'system', content: systemPrompt },
  ];

  for (const msg of messages) {
    if (msg.images && msg.images.length > 0) {
      hasImages = true;
      // Build multimodal content array
      const contentParts = [];
      if (msg.content) {
        contentParts.push({ type: 'text', text: msg.content });
      }
      for (const img of msg.images) {
        contentParts.push({
          type: 'image_url',
          image_url: { url: img } // base64 data URL
        });
      }
      apiMessages.push({ role: msg.role, content: contentParts });
    } else {
      apiMessages.push({ role: msg.role, content: msg.content });
    }
  }

  // If images present, force vision-capable model
  const selectedModel = hasImages
    ? 'meta-llama/llama-4-scout-17b-16e-instruct'
    : (model || 'llama-3.3-70b-versatile');

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: selectedModel,
        messages: apiMessages,
        temperature: 0.7,
        max_tokens: 4096,
        stream: true,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Groq API error:', response.status, errorData);
      return res.status(response.status).json({
        error: errorData.error?.message || `Groq API returned ${response.status}`
      });
    }

    // Stream SSE to client
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed === '' || trimmed === 'data: [DONE]') {
          if (trimmed === 'data: [DONE]') {
            res.write('data: [DONE]\n\n');
          }
          continue;
        }
        if (trimmed.startsWith('data: ')) {
          res.write(trimmed + '\n\n');
        }
      }
    }

    res.end();
  } catch (err) {
    console.error('Server error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.end();
    }
  }
});

// ─── Audio Transcription Endpoint (Whisper) ──────────────────────────────────
app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === 'gsk_your_api_key_here') {
    return res.status(500).json({ error: 'GROQ_API_KEY is not configured.' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'No audio file provided.' });
  }

  try {
    // Use Node.js built-in FormData, Blob, and File (available in Node 18+)
    const audioBuffer = fs.readFileSync(req.file.path);
    const blob = new Blob([audioBuffer], { type: req.file.mimetype || 'audio/webm' });

    const formData = new FormData();
    formData.set('file', new File([blob], req.file.originalname || 'recording.webm', { type: req.file.mimetype || 'audio/webm' }));
    formData.set('model', 'whisper-large-v3-turbo');
    formData.set('language', 'en');

    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
      body: formData,
    });

    // Clean up uploaded file
    fs.unlink(req.file.path, () => {});

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Whisper API error:', response.status, errorData);
      return res.status(response.status).json({
        error: errorData.error?.message || `Whisper API returned ${response.status}`
      });
    }

    const data = await response.json();
    res.json({ text: data.text || '' });

  } catch (err) {
    console.error('Transcription error:', err);
    // Clean up
    if (req.file) fs.unlink(req.file.path, () => {});
    res.status(500).json({ error: 'Transcription failed: ' + err.message });
  }
});

// ─── File Upload & Text Extraction ───────────────────────────────────────────
app.post('/api/upload-file', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file provided.' });
  }

  try {
    const ext = path.extname(req.file.originalname).toLowerCase();
    const filePath = req.file.path;
    let textContent = '';
    let fileType = 'text';

    // Images — return as base64
    const imageExts = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];
    if (imageExts.includes(ext)) {
      const imageBuffer = fs.readFileSync(filePath);
      const base64 = imageBuffer.toString('base64');
      const mimeType = req.file.mimetype || 'image/png';
      fs.unlink(filePath, () => {});
      return res.json({
        type: 'image',
        name: req.file.originalname,
        size: req.file.size,
        data: `data:${mimeType};base64,${base64}`,
      });
    }

    // Text-based files
    const textExts = ['.txt', '.md', '.csv', '.json', '.js', '.ts', '.py', '.java', '.c', '.cpp', '.h', '.html', '.css', '.xml', '.yaml', '.yml', '.ini', '.cfg', '.log', '.sql', '.sh', '.bat', '.rb', '.go', '.rs', '.php', '.swift', '.kt', '.r', '.m', '.tex', '.env'];
    if (textExts.includes(ext)) {
      textContent = fs.readFileSync(filePath, 'utf-8');
      fileType = 'text';
    } else {
      // Try reading as text anyway
      try {
        textContent = fs.readFileSync(filePath, 'utf-8');
        fileType = 'text';
      } catch {
        textContent = `[Binary file: ${req.file.originalname} (${(req.file.size / 1024).toFixed(1)} KB)]`;
        fileType = 'binary';
      }
    }

    fs.unlink(filePath, () => {});

    // Truncate very large files
    const MAX_CHARS = 50000;
    if (textContent.length > MAX_CHARS) {
      textContent = textContent.slice(0, MAX_CHARS) + '\n\n... [File truncated — showing first 50,000 characters]';
    }

    res.json({
      type: fileType,
      name: req.file.originalname,
      size: req.file.size,
      content: textContent,
    });

  } catch (err) {
    console.error('File upload error:', err);
    if (req.file) fs.unlink(req.file.path, () => {});
    res.status(500).json({ error: 'File processing failed.' });
  }
});

// ─── Available Models Endpoint ───────────────────────────────────────────────
app.get('/api/models', (req, res) => {
  res.json([
    { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B', description: 'Best quality — recommended' },
    { id: 'llama-3.1-8b-instant', name: 'Llama 3.1 8B', description: 'Fastest responses' },
    { id: 'meta-llama/llama-4-scout-17b-16e-instruct', name: 'Llama 4 Scout 17B', description: 'Preview — vision capable' },
  ]);
});

// ─── SPA Fallback (serves landing page for unknown routes) ───────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'landing-page', 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  🎓 AI Tutor is running at http://localhost:${PORT}\n`);
});
