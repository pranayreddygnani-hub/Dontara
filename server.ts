import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import {
  PUBLIC_AUDIO_DIR,
  buildSpokenTeluguScript,
  computeSpokenScriptHash,
  ensurePublicAudioDir,
  getExistingStaticAudio,
  saveStaticAudioFile,
} from './server/narrationUtils.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

let cachedAudioAi: GoogleGenAI | null = null;
function getAudioAi(): GoogleGenAI {
  if (!cachedAudioAi) {
    cachedAudioAi = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

interface NarrateRequestBody {
  cardId?: string;
  lessonName?: string;
  dynasty?: string;
  era?: string;
  cardIndex?: number;
  totalCards?: number;
  heading?: string;
  body?: string;
  caption?: string;
  hasMap?: boolean;
}

interface NarrationResult {
  spokenScript: string;
  audioUrl?: string;
  audioBase64?: string;
  mimeType: string;
}

const MAX_CACHE_ENTRIES = 120;
const narrationCache = new Map<string, NarrationResult>();
const inFlightRequests = new Map<string, Promise<NarrationResult>>();

ensurePublicAudioDir();

function cacheSet(key: string, value: NarrationResult) {
  if (narrationCache.has(key)) {
    narrationCache.delete(key);
  }
  narrationCache.set(key, value);
  if (narrationCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = narrationCache.keys().next().value;
    if (oldestKey) {
      narrationCache.delete(oldestKey);
    }
  }
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        !msg.includes('429') &&
        !msg.includes('RESOURCE_EXHAUSTED') &&
        !msg.includes('too_many_requests') &&
        (msg.includes('503') ||
          msg.includes('500') ||
          msg.includes('ECONNRESET') ||
          msg.includes('fetch failed'));
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

async function compressWavToMp3(wavBuffer: Buffer): Promise<Buffer | null> {
  const { execFile } = await import('child_process');
  const { promisify } = await import('util');
  const os = await import('os');
  const execFileAsync = promisify(execFile);
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const wavPath = path.join(os.tmpdir(), `narrate-${stamp}.wav`);
  const mp3Path = path.join(os.tmpdir(), `narrate-${stamp}.mp3`);
  try {
    await fs.promises.writeFile(wavPath, wavBuffer);
    await execFileAsync('ffmpeg', [
      '-y',
      '-i',
      wavPath,
      '-vn',
      '-ar',
      '22050',
      '-ac',
      '1',
      '-b:a',
      '24k',
      mp3Path,
    ]);
    return await fs.promises.readFile(mp3Path);
  } catch {
    return null;
  } finally {
    await fs.promises.unlink(wavPath).catch(() => {});
    await fs.promises.unlink(mp3Path).catch(() => {});
  }
}

async function generateSpokenNarration(input: NarrateRequestBody): Promise<NarrationResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }

  const spokenScript = buildSpokenTeluguScript(input);

  const audioAi = getAudioAi();

  const ttsInteraction = await withRetry(() =>
    audioAi.interactions.create(
      {
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: spokenScript,
            annotations: [
              {
                type: 'speech_metadata',
                style:
                  'Warm, expressive, clear Telugu historical storyteller. Speak with natural conversational cadence, gentle pauses between ideas, and clear pronunciation so anyone listening understands the full story effortlessly without reading.',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: 'te-IN',
              voice: 'Kore',
            },
          ],
        },
        store: false,
      },
      { maxRetries: 0 }
    )
  );

  const audio = ttsInteraction.output_audio;
  if (!audio?.data) {
    throw new Error('Audio narration could not be generated for this card.');
  }

  const mimeType = audio.mime_type || 'audio/wav';

  // Permanently cache the generated audio into public/audio/<cardId>.mp3 (or .wav) + manifest.json
  // so no future listener ever needs to call the API for this card again.
  if (input.cardId) {
    const wavBuffer = Buffer.from(audio.data, 'base64');
    const mp3Buffer = await compressWavToMp3(wavBuffer);
    const scriptHash = computeSpokenScriptHash(spokenScript);
    const savedUrl = mp3Buffer
      ? saveStaticAudioFile(input.cardId, mp3Buffer, 'mp3', scriptHash)
      : saveStaticAudioFile(input.cardId, wavBuffer, 'wav', scriptHash);
    if (savedUrl) {
      return {
        spokenScript,
        audioUrl: savedUrl,
        mimeType: mp3Buffer ? 'audio/mpeg' : 'audio/wav',
      };
    }
  }

  return {
    spokenScript,
    audioBase64: audio.data,
    mimeType,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Serve permanent static audio files directly with zero API overhead
  app.use(
    '/audio',
    express.static(PUBLIC_AUDIO_DIR, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('manifest.json')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    })
  );

  // Serve generated promo reels locally in AI Studio (gitignored & excluded from prod dist)
  const promoDir = path.resolve(process.cwd(), 'public/promo');
  app.get('/promo/dontara-instagram-reel.mp4', (req: Request, res: Response) => {
    const filePath = path.join(promoDir, 'dontara-instagram-reel.mp4');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('Reel not found.');
      return;
    }
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="dontara-instagram-reel.mp4"');
    }
    res.sendFile(filePath);
  });

  app.get('/reel', (_req: Request, res: Response) => {
    const filePath = path.join(promoDir, 'dontara-instagram-reel.mp4');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('Promo reel is not present in this environment.');
      return;
    }
    res.type('html').send(`<!doctype html>
<html lang="te">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>దొంతర · Instagram Reel Download</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: radial-gradient(circle at top, #1e1b5c 0%, #09081c 70%);
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 28px 16px 48px;
      gap: 20px;
    }
    .header { text-align: center; max-width: 440px; }
    .header h1 { color: #f5c451; font-size: 24px; margin-bottom: 6px; }
    .header p { color: #cbd5e1; font-size: 14px; line-height: 1.5; }
    .phone {
      width: min(360px, 92vw);
      aspect-ratio: 9 / 16;
      border-radius: 28px;
      overflow: hidden;
      border: 2px solid rgba(245, 196, 81, 0.45);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      background: #000;
    }
    video { width: 100%; height: 100%; object-fit: cover; display: block; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; width: min(420px, 94vw); }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 13px 22px; border-radius: 999px; font-weight: 700; font-size: 15px;
      text-decoration: none; cursor: pointer; border: none; transition: transform 0.15s;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: #f5c451; color: #120f26; }
    .btn-secondary { background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(255,255,255,0.2); }
    .caption-box {
      width: min(440px, 94vw);
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(245, 196, 81, 0.22);
      border-radius: 16px;
      padding: 16px;
      font-size: 13.5px;
      line-height: 1.6;
      color: #e2e8f0;
      white-space: pre-wrap;
    }
    .caption-label { font-size: 12px; color: #f5c451; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 8px; display: block; }
  </style>
</head>
<body>
  <div class="header">
    <h1>దొంతర · Instagram Reel (9:16)</h1>
    <p>1080×1920 · 29s · Telugu Voiceover + Captions · Ready to upload to @dontara19</p>
  </div>
  <div class="phone">
    <video src="/promo/dontara-instagram-reel.mp4" controls playsinline preload="metadata"></video>
  </div>
  <div class="actions">
    <button class="btn btn-primary" id="downloadBtn" type="button">⬇ Download Reel (.mp4)</button>
    <button class="btn btn-secondary" id="copyBtn" type="button">Copy Instagram Caption</button>
  </div>
  <div class="caption-box"><span class="caption-label">Ready-to-paste Instagram Caption</span><div id="captionText">మన తెలుగు చరిత్ర, భాష, పురాణాలు — పుస్తకాలు చదవకుండానే 5 నిమిషాల్లో కథల్లా వినండి! 🎧✨

శాతవాహనులు, కాకతీయులు, విజయనగరం నుంచి తెలుగు నుడి పుట్టుక & ప్రపంచ విజ్ఞానం వరకు — 67 తెలుగు ఆడియో ఎపిసోడ్లు.

✅ తెలుగు & Tenglish లో చదువుకోవచ్చు
✅ ఫోన్ లాక్ చేసినా ఆడియో వినొచ్చు
✅ 100% ఉచితం · 1-Tap లో యాప్ ఇన్‌స్టాల్ చేసుకోండి

👉 బయోలోని dontara.in లింక్ క్లిక్ చేసి ఇప్పుడే వినండి!

#Dontara #దొంతర #TeluguHistory #TeluguPodcast #TeluguStories #TeluguAudio #Kakatiya #Vijayanagara #TeluguNudi #AndhraPradesh #Telangana</div></div>
  <script>
    document.getElementById('downloadBtn').addEventListener('click', async () => {
      const btn = document.getElementById('downloadBtn');
      btn.textContent = 'Preparing MP4…';
      try {
        const res = await fetch('/promo/dontara-instagram-reel.mp4');
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dontara-instagram-reel.mp4';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      } catch {
        window.location.href = '/promo/dontara-instagram-reel.mp4?download=1';
      } finally {
        btn.textContent = '⬇ Download Reel (.mp4)';
      }
    });
    document.getElementById('copyBtn').addEventListener('click', async () => {
      const txt = document.getElementById('captionText').textContent;
      await navigator.clipboard.writeText(txt);
      const btn = document.getElementById('copyBtn');
      btn.textContent = '✓ Caption Copied!';
      setTimeout(() => { btn.textContent = 'Copy Instagram Caption'; }, 2000);
    });
  </script>
</body>
</html>`);
  });

  app.get('/promo/dontara-x-cover.jpg', (req: Request, res: Response) => {
    const filePath = path.join(promoDir, 'dontara-x-cover.jpg');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('X cover not found.');
      return;
    }
    if (req.query.download === '1') {
      res.setHeader('Content-Disposition', 'attachment; filename="dontara-x-cover.jpg"');
    }
    res.sendFile(filePath);
  });

  app.get('/x-cover', (_req: Request, res: Response) => {
    const filePath = path.join(promoDir, 'dontara-x-cover.jpg');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('X cover banner is not present in this environment.');
      return;
    }
    res.type('html').send(`<!doctype html>
<html lang="te">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>దొంతర · X Cover Banner (1500×500)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: radial-gradient(circle at top, #1e1b5c 0%, #09081c 70%);
      color: #f8fafc;
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 28px 16px 48px;
      gap: 20px;
    }
    .header { text-align: center; max-width: 720px; }
    .header h1 { color: #f5c451; font-size: 24px; margin-bottom: 6px; }
    .header p { color: #cbd5e1; font-size: 14px; line-height: 1.5; }
    .banner-frame {
      width: min(920px, 95vw);
      aspect-ratio: 3 / 1;
      border-radius: 18px;
      overflow: hidden;
      border: 2px solid rgba(245, 196, 81, 0.45);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      background: #090720;
    }
    .banner-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 13px 26px; border-radius: 999px; font-weight: 700; font-size: 15px;
      text-decoration: none; cursor: pointer; border: none; transition: transform 0.15s;
    }
    .btn:active { transform: scale(0.97); }
    .btn-primary { background: #f5c451; color: #120f26; }
  </style>
</head>
<body>
  <div class="header">
    <h1>దొంతర · X Header Banner (1500×500)</h1>
    <p>Exact 3:1 X cover size · Bottom-left clear for your circular profile avatar</p>
  </div>
  <div class="banner-frame">
    <img src="/promo/dontara-x-cover.jpg" alt="దొంతర X Cover Banner" />
  </div>
  <div class="actions">
    <button class="btn btn-primary" id="downloadBtn" type="button">⬇ Download X Cover (.jpg)</button>
  </div>
  <script>
    document.getElementById('downloadBtn').addEventListener('click', async () => {
      const btn = document.getElementById('downloadBtn');
      btn.textContent = 'Preparing JPG…';
      try {
        const res = await fetch('/promo/dontara-x-cover.jpg');
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dontara-x-cover.jpg';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      } catch {
        window.location.href = '/promo/dontara-x-cover.jpg?download=1';
      } finally {
        btn.textContent = '⬇ Download X Cover (.jpg)';
      }
    });
  </script>
</body>
</html>`);
  });

  app.post('/api/narrate', async (req: Request, res: Response) => {
    try {
      const payload = (req.body ?? {}) as NarrateRequestBody;
      const heading = typeof payload.heading === 'string' ? payload.heading.trim() : '';
      const body = typeof payload.body === 'string' ? payload.body.trim() : '';
      const cardId = typeof payload.cardId === 'string' ? payload.cardId.trim() : '';

      if (!heading || !body) {
        res.status(400).json({ error: 'heading and body are required.' });
        return;
      }

      // 1. Always check permanent static audio file first (0 API calls!)
      if (cardId) {
        const staticAudio = getExistingStaticAudio(cardId);
        if (staticAudio) {
          res.json({
            spokenScript: buildSpokenTeluguScript(payload),
            audioUrl: staticAudio.publicUrl,
            mimeType: staticAudio.mimeType,
          });
          return;
        }
      }

      const cacheKey = crypto
        .createHash('sha256')
        .update(
          JSON.stringify({
            v: 2,
            cardId,
            lessonName: payload.lessonName ?? '',
            cardIndex: payload.cardIndex ?? 0,
            heading,
            body,
          })
        )
        .digest('hex');

      const cached = narrationCache.get(cacheKey);
      if (cached) {
        res.json(cached);
        return;
      }

      let pending = inFlightRequests.get(cacheKey);
      if (!pending) {
        pending = generateSpokenNarration(payload)
          .then((result) => {
            cacheSet(cacheKey, result);
            return result;
          })
          .finally(() => {
            inFlightRequests.delete(cacheKey);
          });
        inFlightRequests.set(cacheKey, pending);
      }

      const result = await pending;
      res.json(result);
    } catch (err) {
      const rawMessage =
        err instanceof Error ? err.message : 'Failed to generate audio explanation.';
      const isRateLimit =
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.includes('too_many_requests');
      const isAuthError =
        rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED');

      if (isRateLimit) {
        console.warn('Narration quota limit reached (429).');
        res.status(429).json({
          error:
            'ఈరోజు ఆడియో తయారీ పరిమితి ముగిసింది. ఇప్పటికే సేవ్ చేసిన ఆడియోలు ఎప్పుడైనా పనిచేస్తాయి; కొత్తవి తయారు చేయడానికి Settings > Secrets లో బిల్లింగ్ కీ ఎంచుకోండి లేదా రేపు మళ్ళీ ప్రయత్నించండి.',
        });
        return;
      }

      console.error('Narration API error:', rawMessage);
      res.status(isAuthError ? 403 : 500).json({
        error: isAuthError
          ? 'API కీని Settings > Secrets లో తనిఖీ చేయండి.'
          : 'ఆడియో వివరణ సిద్ధం చేయడంలో సమస్య వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
      });
    }
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  const mountProductionStatic = () => {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  };

  if (!isProduction) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true, hmr: false },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      mountProductionStatic();
    }
  } else {
    mountProductionStatic();
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
