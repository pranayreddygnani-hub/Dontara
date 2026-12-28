import 'dotenv/config';
import { execFile } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { ALL_CHARITRA_LESSONS } from '../src/charitra/sections';
import { TOPPURU_WAR_STORY } from '../src/charitra/toppuruWar';
import {
  PUBLIC_AUDIO_DIR,
  buildSpokenTeluguScript,
  computeSpokenScriptHash,
  ensurePublicAudioDir,
  getExistingStaticAudio,
  readAudioHashes,
  sanitizeCardId,
  syncManifestFromDisk,
  writeAudioHashes,
} from '../server/narrationUtils';

const execFileAsync = promisify(execFile);

const args = process.argv.slice(2);
const syncOnly = args.includes('--sync-only');
const checkStaleOnly = args.includes('--check-stale');
const seedHashesOnly = args.includes('--seed-hashes');
const force = args.includes('--force');
const limitArg = args.find((a) => a.startsWith('--limit='));
const lessonArg = args.find((a) => a.startsWith('--lesson='));
const concurrencyArg = args.find((a) => a.startsWith('--concurrency='));
const maxUsdArg = args.find((a) => a.startsWith('--max-usd='));
const modelArg = args.find((a) => a.startsWith('--model='));
const excludeArg = args.find((a) => a.startsWith('--exclude='));

const maxToGenerate = limitArg ? Number.parseInt(limitArg.split('=')[1], 10) : Infinity;
const filterLessonId = lessonArg ? lessonArg.split('=')[1] : null;
const concurrency = Math.max(
  1,
  Math.min(16, concurrencyArg ? Number.parseInt(concurrencyArg.split('=')[1], 10) : 4)
);
const ttsModel =
  modelArg && modelArg.split('=')[1] === 'gemini-3.8-flash-tts'
    ? 'gemini-3.8-flash-tts'
    : 'gemini-3.8-flash-lite-tts';
const excludedIds = new Set(
  excludeArg ? excludeArg.split('=')[1].split(',').map((s) => s.trim()).filter(Boolean) : []
);

// Default hard spend cap: $4.50 (~₹390)
const maxBudgetUsd = maxUsdArg ? Number.parseFloat(maxUsdArg.split('=')[1]) : 4.5;
const INR_PER_USD = 87;

// Official Gemini 3.8 TTS pricing (switches on 2027-01-01)
const isPost2026 = Date.now() >= Date.UTC(2027, 0, 1);
const AUDIO_OUT_USD_PER_M =
  ttsModel === 'gemini-3.8-flash-tts'
    ? isPost2026
      ? 18.0
      : 9.0
    : isPost2026
      ? 12.0
      : 6.0;
const TEXT_IN_USD_PER_M = isPost2026 ? 1.0 : 0.5;

function estimateCardCostUsd(
  wavBuffer: Buffer,
  spokenChars: number,
  usage?: { total_input_tokens?: number; total_output_tokens?: number }
): number {
  const audioSeconds = Math.max(1, (wavBuffer.length - 44) / (24000 * 2));
  const conservativeOutTokens = Math.ceil(audioSeconds * 32);
  const conservativeInTokens = Math.ceil(spokenChars * 1.2) + 80;

  const outTokens = Math.max(usage?.total_output_tokens ?? 0, conservativeOutTokens);
  const inTokens = Math.max(usage?.total_input_tokens ?? 0, conservativeInTokens);

  return (outTokens / 1_000_000) * AUDIO_OUT_USD_PER_M + (inTokens / 1_000_000) * TEXT_IN_USD_PER_M;
}

async function hasFfmpeg(): Promise<boolean> {
  try {
    await execFileAsync('ffmpeg', ['-version']);
    return true;
  } catch {
    return false;
  }
}

async function compressWavToMp3(wavBuffer: Buffer): Promise<Buffer | null> {
  const tmpDir = os.tmpdir();
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const wavPath = path.join(tmpDir, `narration-${stamp}.wav`);
  const mp3Path = path.join(tmpDir, `narration-${stamp}.mp3`);
  try {
    await fs.promises.writeFile(wavPath, wavBuffer);
    await execFileAsync('ffmpeg', [
      '-y',
      '-i',
      wavPath,
      '-vn',
      '-ar',
      '24000',
      '-ac',
      '1',
      '-b:a',
      '48k',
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

interface CardTask {
  lessonId: string;
  lessonName: string;
  cardId: string;
  cardIndex: number;
  spokenScript: string;
  scriptHash: string;
  reason: 'missing' | 'stale' | 'forced';
}

let globalNextDispatchAt = 0;
let currentMinIntervalMs = 6050; // Matches Tier-1 ~10 RPM cleanly without burst 429s

async function waitForRateLimitSlot(): Promise<void> {
  const now = Date.now();
  const scheduled = Math.max(now, globalNextDispatchAt);
  globalNextDispatchAt = scheduled + currentMinIntervalMs;
  const waitMs = scheduled - now;
  if (waitMs > 0) {
    await new Promise((r) => setTimeout(r, waitMs));
  }
}

async function generateWithRetry(
  audioAi: GoogleGenAI,
  spokenScript: string,
  maxAttempts = 6
): Promise<{
  wavBuffer: Buffer;
  usage?: { total_input_tokens?: number; total_output_tokens?: number };
} | null> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await waitForRateLimitSlot();
    try {
      const interaction = await audioAi.interactions.create(
        {
          model: ttsModel,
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
            speech_config: [{ language: 'te-IN', voice: 'Kore' }],
          },
          store: false,
        },
        { maxRetries: 0 }
      );
      const audio = interaction.output_audio;
      if (!audio?.data) return null;
      return {
        wavBuffer: Buffer.from(audio.data, 'base64'),
        usage: interaction.usage as
          | { total_input_tokens?: number; total_output_tokens?: number }
          | undefined,
      };
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('per day')) {
        throw err;
      }
      const isRateLimit =
        msg.includes('429') ||
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('too_many_requests');
      const isTransient =
        isRateLimit ||
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('502') ||
        msg.includes('504') ||
        msg.includes('ECONNRESET') ||
        msg.includes('fetch failed') ||
        msg.includes('ETIMEDOUT');
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      if (isRateLimit) {
        currentMinIntervalMs = Math.min(7200, Math.round(currentMinIntervalMs * 1.25));
        const matchSec = msg.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
        const waitSec = matchSec ? Math.ceil(Number.parseFloat(matchSec[1])) + 2 : 12 * attempt;
        globalNextDispatchAt = Math.max(globalNextDispatchAt, Date.now() + waitSec * 1000);
        await new Promise((r) => setTimeout(r, waitSec * 1000));
      } else {
        await new Promise((r) => setTimeout(r, 2000 * attempt));
      }
    }
  }
  throw lastError;
}

async function main() {
  ensurePublicAudioDir();

  if (syncOnly) {
    const manifest = syncManifestFromDisk();
    console.log(
      `Synced public/audio/manifest.json with ${Object.keys(manifest).length} static audio files.`
    );
    return;
  }

  const allLessons = [...ALL_CHARITRA_LESSONS, TOPPURU_WAR_STORY].filter(
    (l) => !filterLessonId || l.id === filterLessonId
  );

  const hashes = readAudioHashes();

  if (seedHashesOnly) {
    let seeded = 0;
    for (const lesson of allLessons) {
      for (let idx = 0; idx < lesson.cards.length; idx++) {
        const card = lesson.cards[idx];
        if (excludedIds.has(card.id)) {
          delete hashes[card.id];
          continue;
        }
        if (getExistingStaticAudio(card.id) && !hashes[card.id]) {
          const spokenScript = buildSpokenTeluguScript({
            cardId: card.id,
            lessonName: lesson.name,
            cardIndex: idx,
            heading: card.heading,
            body: card.body,
          });
          hashes[card.id] = computeSpokenScriptHash(spokenScript);
          seeded++;
        }
      }
    }
    writeAudioHashes(hashes);
    syncManifestFromDisk();
    console.log(
      `Seeded hashes for ${seeded} existing audio files (excluded: ${[...excludedIds].join(', ') || 'none'}).`
    );
    return;
  }

  const pendingTasks: CardTask[] = [];
  let upToDate = 0;
  let missingCount = 0;
  let staleCount = 0;
  let totalCards = 0;

  for (const lesson of allLessons) {
    for (let idx = 0; idx < lesson.cards.length; idx++) {
      const card = lesson.cards[idx];
      totalCards++;
      const spokenScript = buildSpokenTeluguScript({
        cardId: card.id,
        lessonName: lesson.name,
        cardIndex: idx,
        heading: card.heading,
        body: card.body,
      });
      const scriptHash = computeSpokenScriptHash(spokenScript);
      const hasFile = Boolean(getExistingStaticAudio(card.id));
      const hashMatches = hashes[card.id] === scriptHash;

      if (!force && hasFile && hashMatches) {
        upToDate++;
        continue;
      }

      const reason: CardTask['reason'] = force ? 'forced' : hasFile ? 'stale' : 'missing';
      if (reason === 'stale') staleCount++;
      else if (reason === 'missing') missingCount++;

      pendingTasks.push({
        lessonId: lesson.id,
        lessonName: lesson.name,
        cardId: card.id,
        cardIndex: idx,
        spokenScript,
        scriptHash,
        reason,
      });
    }
  }

  // Prioritize stale (text-edited) cards first so updated lessons stay synced immediately!
  pendingTasks.sort((a, b) => {
    if (a.reason === 'stale' && b.reason !== 'stale') return -1;
    if (a.reason !== 'stale' && b.reason === 'stale') return 1;
    return 0;
  });

  if (checkStaleOnly) {
    console.log(
      `Audit: ${upToDate}/${totalCards} up-to-date | ${staleCount} stale (text changed) | ${missingCount} missing`
    );
    if (staleCount > 0) {
      console.log(
        'Stale cards:',
        pendingTasks.filter((t) => t.reason === 'stale').map((t) => t.cardId)
      );
    }
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    console.error('GEMINI_API_KEY is required in environment to pre-generate audio.');
    process.exit(1);
  }

  const audioAi = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const useMp3 = await hasFfmpeg();
  const tasksToRun = Number.isFinite(maxToGenerate)
    ? pendingTasks.slice(0, maxToGenerate)
    : pendingTasks;

  console.log(
    `Model: ${ttsModel} ($${AUDIO_OUT_USD_PER_M}/1M audio tok) | Format: ${useMp3 ? 'MP3 48kbps' : 'WAV'} | Cap: $${maxBudgetUsd.toFixed(2)} (~₹${Math.round(maxBudgetUsd * INR_PER_USD)})`
  );
  console.log(
    `Total: ${totalCards} | Up-to-date: ${upToDate} | Stale: ${staleCount} | Missing: ${missingCount} | Generating now: ${tasksToRun.length}`
  );

  if (tasksToRun.length === 0) {
    syncManifestFromDisk();
    console.log(`All ${totalCards} cards are up-to-date!`);
    return;
  }

  let cursor = 0;
  let generated = 0;
  let failed = 0;
  let totalEstUsd = 0;
  let abortAll = false;

  const worker = async () => {
    while (!abortAll) {
      if (totalEstUsd >= Math.max(0, maxBudgetUsd - 0.08)) {
        abortAll = true;
        console.warn(
          `\nBudget cap reached ($${totalEstUsd.toFixed(2)} / $${maxBudgetUsd.toFixed(2)}, ~₹${Math.round(totalEstUsd * INR_PER_USD)}). Stopping cleanly.`
        );
        return;
      }

      const idx = cursor;
      if (idx >= tasksToRun.length) return;
      cursor += 1;
      const task = tasksToRun[idx];

      try {
        const result = await generateWithRetry(audioAi, task.spokenScript);
        if (!result) {
          failed += 1;
          console.warn(`  [empty] ${task.lessonId} / ${task.cardId}`);
          continue;
        }

        const cardUsd = estimateCardCostUsd(
          result.wavBuffer,
          task.spokenScript.length,
          result.usage
        );
        totalEstUsd += cardUsd;

        const mp3Buffer = useMp3 ? await compressWavToMp3(result.wavBuffer) : null;
        const safeId = sanitizeCardId(task.cardId);
        const ext = mp3Buffer ? 'mp3' : 'wav';
        const outBuffer = mp3Buffer ?? result.wavBuffer;
        const targetPath = path.join(PUBLIC_AUDIO_DIR, `${safeId}.${ext}`);
        await fs.promises.writeFile(targetPath, outBuffer);

        hashes[task.cardId] = task.scriptHash;
        generated += 1;

        if (task.reason === 'stale') {
          console.log(`  [refreshed] ${task.cardId}`);
        }
        if (generated % 10 === 0 || generated === tasksToRun.length) {
          writeAudioHashes(hashes);
          syncManifestFromDisk();
          console.log(
            `Progress: ${upToDate + generated}/${totalCards} up-to-date (${generated} new/refreshed, ${failed} failed) | Est. spend: $${totalEstUsd.toFixed(2)} (~₹${Math.round(totalEstUsd * INR_PER_USD)}) / $${maxBudgetUsd.toFixed(2)} | pace=${currentMinIntervalMs}ms`
          );
        }
      } catch (err) {
        failed += 1;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('per day')) {
          console.warn(
            `\nDaily quota reached after generating ${generated} files: ${msg.slice(0, 180)}`
          );
          abortAll = true;
          return;
        }
        console.error(`  [err] ${task.cardId}: ${msg.slice(0, 200)}`);
      }
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(concurrency, tasksToRun.length) }, () => worker())
  );

  writeAudioHashes(hashes);
  const manifest = syncManifestFromDisk();
  console.log(
    `\nFinished batch! Generated/refreshed: ${generated}, Failed: ${failed}, Total files in manifest: ${Object.keys(manifest).length}/${totalCards}, Est. spend: $${totalEstUsd.toFixed(2)} (~₹${Math.round(totalEstUsd * INR_PER_USD)})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
