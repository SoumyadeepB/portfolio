export const INTRO_STORAGE_KEY = 'portfolio-intro-seen'

export const GREETINGS = Object.freeze([
  { word: 'Hello', language: 'English' },
  { word: 'নমস্কার', language: 'Bengali' },
  { word: 'Hallo', language: 'German' },
  { word: 'नमस्ते', language: 'Hindi' },
  { word: 'Hola', language: 'Spanish' },
])

export const INTRO_TIMING = Object.freeze({
  firstVisit: { coverHold: 800, opening: 720, startDelay: 500, stepDuration: 560 },
  returning: { coverHold: 500, opening: 600, startDelay: 400, stepDuration: 420 },
  reducedMotion: 450,
  exit: 360,
})

export const INTRO_SKIP_KEYS = Object.freeze(['Enter', 'Escape', ' ', 'ArrowDown'])
