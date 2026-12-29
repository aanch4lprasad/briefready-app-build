const CHAR_MAP: Record<string, string> = {
  '\u2018': "'",
  '\u2019': "'",
  '\u201C': '"',
  '\u201D': '"',
  '\u2013': '-',
  '\u2014': '-',
  '\u00A0': ' ',
}

interface Normalized {
  text: string
  map: number[]
}

function normalize(input: string): Normalized {
  let text = ''
  const map: number[] = []
  let lastWasSpace = false
  for (let i = 0; i < input.length; i++) {
    const raw = input[i]
    const ch = (CHAR_MAP[raw] ?? raw).toLowerCase()
    if (/\s/.test(ch)) {
      if (lastWasSpace || text.length === 0) continue
      text += ' '
      map.push(i)
      lastWasSpace = true
    } else {
      text += ch
      map.push(i)
      lastWasSpace = false
    }
  }
  return { text, map }
}

function cleanQuote(quote: string) {
  return normalize(quote)
    .text.trim()
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/[.,;:!?]+$/g, '')
    .trim()
}

export interface Range {
  start: number
  end: number
}

export function findQuoteRange(source: string, quote: string): Range | null {
  if (!quote) return null
  const needle = cleanQuote(quote)
  if (needle.length < 2) return null
  const hay = normalize(source)
  const idx = hay.text.indexOf(needle)
  if (idx === -1) return null
  const start = hay.map[idx]
  const end = hay.map[idx + needle.length - 1] + 1
  return { start, end }
}

export function quoteExists(source: string, quote: string) {
  return findQuoteRange(source, quote) !== null
}

export function exactQuote(source: string, quote: string) {
  const range = findQuoteRange(source, quote)
  return range ? source.slice(range.start, range.end) : null
}
