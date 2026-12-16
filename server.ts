import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const LESSON_SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    hookTitle: { type: 'string' },
    storyIntro: { type: 'string' },
    visualAnchor: { type: 'string' },
    goldenRule: { type: 'string' },
    speakText: { type: 'string' },
    speechLang: { type: 'string' },
    matchPairs: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          left: { type: 'string' },
          right: { type: 'string' },
        },
        required: ['left', 'right'],
      },
    },
    wordOrderTarget: { type: 'string' },
    wordOrderTokens: {
      type: 'array',
      items: { type: 'string' },
    },
    quizPrompt: { type: 'string' },
    quizOptions: {
      type: 'array',
      items: { type: 'string' },
    },
    quizCorrectIndex: { type: 'integer' },
    quizExplanation: { type: 'string' },
  },
  required: [
    'title',
    'hookTitle',
    'storyIntro',
    'visualAnchor',
    'goldenRule',
    'speakText',
    'speechLang',
    'matchPairs',
    'wordOrderTarget',
    'wordOrderTokens',
    'quizPrompt',
    'quizOptions',
    'quizCorrectIndex',
    'quizExplanation',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, aiReady: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/ai-tutor', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'AI Öğretmen için GEMINI_API_KEY henüz yapılandırılmamış. Ayarlar > Gizli Anahtarlar (Secrets) panelinden ekleyin.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      language?: unknown;
      topic?: unknown;
      level?: unknown;
    };

    const language = typeof body.language === 'string' ? body.language.trim() : '';
    const topic = typeof body.topic === 'string' ? body.topic.trim() : 'Günlük Konuşma';
    const level = typeof body.level === 'string' ? body.level.trim() : 'Başlangıç';

    if (!language || language.length > 60) {
      res.status(400).json({ error: 'Lütfen geçerli bir hedef dil veya konu girin.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const prompt = [
        `M3-Lingo uygulaması için Türkçe açıklamalı, etkileşimli bir ${language} dersi oluştur.`,
        `Konu: ${topic.slice(0, 80)}`,
        `Seviye: ${level.slice(0, 40)}`,
        `Kurallar:`,
        `- title: Kısa ders başlığı (Türkçe).`,
        `- hookTitle ve storyIntro: Öğrencinin aklında kalacak akıcı, hikaye tabanlı hafıza kancası (Türkçe).`,
        `- visualAnchor: Kısa okunuş / görsel çağrışım ipucu (Türkçe).`,
        `- goldenRule: Tek cümlelik altın dil kuralı (Türkçe).`,
        `- speakText: Hedef dilde telaffuz edilecek 1 doğal cümle.`,
        `- speechLang: BCP-47 dil kodu (örn. en-GB, es-ES, de-DE, fr-FR, ja-JP, ko-KR, it-IT, nl-NL, nb-NO, la).`,
        `- matchPairs: Tam 4 adet { left: hedef dilde kelime/ifade, right: Türkçe anlamı }.`,
        `- wordOrderTarget: Hedef dilde 3-6 kelimelik kısa cümle.`,
        `- wordOrderTokens: wordOrderTarget cümlesinin kelimelerinin sıralı dizisi.`,
        `- quizPrompt: Türkçe çoktan seçmeli soru.`,
        `- quizOptions: Tam 3 seçenek.`,
        `- quizCorrectIndex: 0, 1 veya 2.`,
        `- quizExplanation: Doğru cevabın Türkçe açıklaması.`,
      ].join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction:
          'Sen M3-Lingo eğitim uygulamasının yapay zeka dil öğretmenisin. Yanıtları her zaman istenen JSON şemasına uygun, doğru ve eğitici üret.',
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: LESSON_SCHEMA,
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Yapay zeka boş yanıt döndürdü. Tekrar deneyin.' });
        return;
      }

      const lesson = JSON.parse(raw);
      res.json({ lesson });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Bilinmeyen sunucu hatası';
      res.status(500).json({ error: `AI ders oluşturma başarısız: ${message}` });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`M3-Lingo server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start M3-Lingo server:', err);
  process.exit(1);
});
