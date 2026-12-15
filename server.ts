import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;

interface SocraticRequestBody {
  mode?: 'character' | 'debate_feedback';
  characterName?: string;
  characterPersona?: string;
  debateTitle?: string;
  userMessage?: string;
  stage?: number;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Optional server-side Gemini Socratic endpoint (never exposes API key to client)
  app.post('/api/socratic', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'Optional live Socratic AI is not configured (GEMINI_API_KEY unset). All built-in philosophical dialogues, debates, and challenges remain fully playable.',
      });
      return;
    }

    const body = (req.body || {}) as SocraticRequestBody;
    const mode = body.mode;
    const userMessage = typeof body.userMessage === 'string' ? body.userMessage.trim() : '';

    if (!userMessage || userMessage.length > 1500 || (mode !== 'character' && mode !== 'debate_feedback')) {
      res.status(400).json({ error: 'Invalid request payload for Socratic dialogue.' });
      return;
    }

    const stage = typeof body.stage === 'number' ? Math.min(5, Math.max(1, body.stage)) : 1;

    const systemInstruction =
      mode === 'character'
        ? `You are roleplaying ${body.characterName || 'a philosophical guide'} inside the educational game THE HUMAN CONDITION.
Persona: ${body.characterPersona || 'Thoughtful Socratic interlocutor.'}
Rules:
- Never force one absolute philosophical answer or judge the player's personal worth.
- Never claim psychological diagnoses or give harmful advice.
- Keep your reply concise (3-5 clear sentences), accessible at Stage ${stage}/5 depth, offering one nuanced perspective or counter-perspective and ending with one sharp follow-up question.`
        : `You are an educational logic and philosophy tutor reviewing a player's debate synthesis on "${body.debateTitle || 'Philosophical Debate'}" inside THE HUMAN CONDITION.
Rules:
- Evaluate the strength of the argument and reasoning, never the player's worth.
- Identify one clear strength, point out one unexamined assumption or strongest counterargument from the opposing philosophical tradition, and suggest one sharp question to refine the thesis.
- Keep response concise (4-5 sentences), fair, and balanced across traditions.`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: { 'User-Agent': 'aistudio-build' },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userMessage,
        config: {
          systemInstruction,
          maxOutputTokens: 320,
          temperature: 0.7,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Received empty response from Socratic AI service.' });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upstream AI error';
      res.status(502).json({ error: `Socratic AI service error: ${message}` });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`THE HUMAN CONDITION server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
