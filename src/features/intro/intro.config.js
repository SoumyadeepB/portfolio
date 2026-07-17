export const INTRO_STORAGE_KEY = 'portfolio-intro-seen'

export const GREETINGS = Object.freeze([
  { word: 'Hello', language: 'English' },
  { word: 'নমস্কার', language: 'Bengali' },
  { word: 'Hallo', language: 'German' },
  { word: 'Bonjour', language: 'French' },
  { word: 'नमस्ते', language: 'Hindi' },
  { word: 'こんにちは', language: 'Japanese' },
  { word: 'Hola', language: 'Spanish' },
])

export const INTRO_TIMING = Object.freeze({
  firstVisit: { startDelay: 360, stepDuration: 320, finishAt: 2360 },
  returning: { startDelay: 300, stepDuration: 280, finishAt: 2050 },
  reducedMotion: 450,
  exit: 620,
})

export const INTRO_SKIP_KEYS = Object.freeze(['Enter', 'Escape', ' ', 'ArrowDown'])
