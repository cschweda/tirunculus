import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
// @ts-expect-error kokoro-js is installed in this folder only, outside the main workspace.
import { KokoroTTS } from 'kokoro-js'
import { VOICES, clipPath, toModelPhones, transcribe } from '@tirunculus/audio'
import { audioTexts } from '@tirunculus/content'

const MODEL = 'onnx-community/Kokoro-82M-v1.0-ONNX'
const outRoot = fileURLToPath(new URL('../../../apps/site/public/audio/', import.meta.url))

interface Cut {
  from: number
  to: number
  removedMs: number
}

/** Where the word starts and ends in the model's output. See the README for why each number is what it is. */
function cut(samples: Float32Array, rate: number, endsInS: boolean): Cut {
  const frame = Math.round(rate / 100) // 10 ms
  const count = Math.floor(samples.length / frame)
  const rms: number[] = []
  const crossingsPerSecond: number[] = []
  for (let f = 0; f < count; f++) {
    let sum = 0
    let crossings = 0
    for (let i = f * frame; i < (f + 1) * frame; i++) {
      const v = samples[i]!
      sum += v * v
      if (i > f * frame && v < 0 !== samples[i - 1]! < 0) crossings++
    }
    rms.push(Math.sqrt(sum / frame))
    crossingsPerSecond.push(crossings * 100)
  }
  const peak = Math.max(...rms)
  const loud = (f: number, share: number) => rms[f]! >= share * peak

  let start = 0
  while (start < count - 3 && !(loud(start, 0.1) && loud(start + 1, 0.1) && loud(start + 2, 0.1)))
    start++
  let end = count - 1
  while (end > start && !loud(end, 0.005)) end--

  let removedMs = 0
  if (endsInS) {
    // Find the last stretch of hiss at least 40 ms long. Voiced sound after it was added by the model.
    const hiss = (f: number) => loud(f, 0.03) && crossingsPerSecond[f]! > 4000
    const voiced = (f: number) => loud(f, 0.08) && crossingsPerSecond[f]! <= 4000
    let lastHissEnd = -1
    for (let f = 0; f <= end;) {
      if (!hiss(f)) {
        f++
        continue
      }
      let g = f
      while (g <= end && hiss(g)) g++
      if (g - f >= 4) lastHissEnd = g
      f = g
    }
    if (lastHissEnd >= 0) {
      let addedVoice = false
      for (let f = lastHissEnd; f <= end; f++) addedVoice ||= voiced(f)
      if (addedVoice) {
        removedMs = (end - lastHissEnd + 1) * 10
        end = lastHissEnd - 1
      }
    }
  }
  return {
    from: Math.max(0, start * frame - Math.round(0.015 * rate)),
    to: Math.min(samples.length, (end + 1) * frame + Math.round(0.16 * rate)),
    removedMs,
  }
}

function writeMp3(samples: Float32Array, rate: number, path: string) {
  const seconds = samples.length / rate
  const filters = [
    'afade=t=in:d=0.012',
    `afade=t=out:st=${Math.max(0, seconds - 0.03).toFixed(3)}:d=0.03`,
    'loudnorm=I=-18:TP=-2',
  ]
  mkdirSync(dirname(path), { recursive: true })
  const result = spawnSync(
    'ffmpeg',
    [
      '-loglevel',
      'error',
      '-y',
      '-f',
      'f32le',
      '-ar',
      String(rate),
      '-ac',
      '1',
      '-i',
      'pipe:0',
      '-af',
      filters.join(','),
      '-ac',
      '1',
      '-b:a',
      '64k',
      path,
    ],
    { input: Buffer.from(samples.buffer, samples.byteOffset, samples.byteLength) },
  )
  if (result.status !== 0)
    throw new Error(`ffmpeg failed for ${path}: ${result.stderr?.toString() ?? result.error}`)
}

const texts = audioTexts()
const bySound = new Map<string, string>() // transcription -> a text that has it
for (const text of texts) {
  const sounds = transcribe(text)
  if (sounds && !bySound.has(sounds)) bySound.set(sounds, text)
}
console.log(
  `${texts.length} texts, ${bySound.size} distinct pronunciations, ${VOICES.length} voices`,
)

const tts = await KokoroTTS.from_pretrained(MODEL, { dtype: 'fp32', device: 'cpu' })
rmSync(outRoot, { recursive: true, force: true })

for (const voice of VOICES) {
  for (const [sounds, text] of bySound) {
    const phones = toModelPhones(sounds, voice.accent)
    const { input_ids } = tts.tokenizer(phones, { truncation: true })
    if (input_ids.dims.at(-1) !== [...phones].length + 2)
      throw new Error(`The model does not know every sound in "${text}" (${phones})`)
    const audio = await tts.generate_from_ids(input_ids, { voice: voice.model, speed: voice.speed })
    const samples: Float32Array = audio.audio
    const rate: number = audio.sampling_rate
    const { from, to, removedMs } = cut(samples, rate, sounds.endsWith('s'))
    if (removedMs > 0)
      console.log(
        `  ${voice.id}: removed ${removedMs} ms of added sound after the final s of "${text}"`,
      )
    writeMp3(samples.subarray(from, to), rate, outRoot + clipPath(text, voice.id))
  }
  console.log(`done ${voice.id}`)
}
