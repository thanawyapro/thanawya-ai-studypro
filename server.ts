/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT || 3000);

// Lazy-initialized Gemini client with check
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in the environment variables. The tutor fallback mode will copy prompt text only.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: key || "PLACEHOLDER",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return geminiClient;
}



type OpenAITutorMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

async function callOpenAITutor(prompt: string, systemInstruction?: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    const err = new Error('NO_OPENAI_API_KEY');
    (err as any).code = 'NO_OPENAI_API_KEY';
    throw err;
  }

  const messages: OpenAITutorMessage[] = [
    {
      role: 'system',
      content: systemInstruction || 'أنت مدرس ذكي متخصص في شرح مناهج الثانوية العامة المصرية بأسلوب واضح ومنظم ومناسب للطلاب.'
    },
    {
      role: 'user',
      content: prompt
    }
  ];

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-5.4-mini',
      input: messages,
      temperature: 0.35,
      max_output_tokens: 2200
    })
  });

  const data: any = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data?.error?.message || `OpenAI request failed with status ${response.status}`;
    const err = new Error(message);
    (err as any).status = response.status;
    throw err;
  }

  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return data.output_text;
  }

  const chunks: string[] = [];
  if (Array.isArray(data.output)) {
    for (const item of data.output) {
      if (Array.isArray(item?.content)) {
        for (const content of item.content) {
          if (typeof content?.text === 'string') chunks.push(content.text);
        }
      }
    }
  }

  return chunks.join('\n').trim() || 'لم يتم استلام رد نصي واضح من ChatGPT.';
}

// REST API endpoint for integrated tutor experience
app.post('/api/tutor', async (req, res) => {
  try {
    const { prompt, systemInstruction } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt parameter" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return res.status(503).json({
        error: "NO_API_KEY",
        message: "لم يتم تكوين مفتاح الذكاء الاصطناعي (GEMINI_API_KEY) في إعدادات التطبيق. يرجى تهيئته في Secrets أو نسخ البرومبت يدويًا."
      });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    const outputText = response.text;
    res.json({ output: outputText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error?.message || "حدث خطأ غير متوقع أثناء الاتصال بالذكاء الاصطناعي." });
  }
});



// REST API endpoint for in-app ChatGPT tutor experience
app.post('/api/openai-tutor', async (req, res) => {
  try {
    const { prompt, systemInstruction } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt parameter" });
    }

    try {
      const output = await callOpenAITutor(prompt, systemInstruction);
      return res.json({ output, provider: 'openai' });
    } catch (error: any) {
      if (error?.code === 'NO_OPENAI_API_KEY' || error?.message === 'NO_OPENAI_API_KEY') {
        return res.status(503).json({
          error: 'NO_OPENAI_API_KEY',
          message: 'لم يتم تكوين مفتاح OpenAI بعد (OPENAI_API_KEY). ضع المفتاح في متغيرات البيئة أو Secrets لتفعيل ChatGPT داخل التطبيق.'
        });
      }
      throw error;
    }
  } catch (error: any) {
    console.error("OpenAI API Error:", error);
    res.status(error?.status || 500).json({ error: error?.message || "حدث خطأ غير متوقع أثناء الاتصال بـ ChatGPT." });
  }
});

// App environment status endpoint
app.get('/api/status', (req, res) => {
  res.json({
    hasApiKey: !!process.env.GEMINI_API_KEY,
    hasOpenAIKey: !!process.env.OPENAI_API_KEY,
    currentTime: new Date().toISOString(),
    isProduction: process.env.NODE_ENV === 'production'
  });
});

// Serve ChatGPT standalone tutor guide interactive workbook
app.get('/chatgpt-tutor-guide.html', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'chatgpt-tutor-guide.html'));
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Development Mode - Mount dynamic Vite dev server middlewares
    console.log("Starting in DEVELOPMENT mode, mounting Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode - Serve pre-bundled front-end assets (dist/ folder)
    console.log("Starting in PRODUCTION mode, serving static elements...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server successfully booted and listening at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((e) => {
  console.error("Failed to start server:", e);
});
