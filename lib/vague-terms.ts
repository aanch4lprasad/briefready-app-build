export const VAGUE_TERMS: Record<string, string> = {
  simple:
    'Simple can mean few features, minimal design, or low cost. Each reading changes scope differently.',
  basic: 'Basic does not define which features are included or excluded.',
  modern: 'Modern is a subjective style. Without references, the visual direction is a guess.',
  clean: 'Clean is a subjective style. Without examples, design revisions are likely.',
  professional:
    'Professional is subjective and does not specify tone, layout, or visual style.',
  sleek: 'Sleek is a subjective look with no measurable definition.',
  minimal: 'Minimal could refer to design, features, or content. It needs clarification.',
  premium: 'Premium implies a quality bar or budget that has not been defined.',
  attractive: 'Attractive is a personal judgement with no agreed criteria.',
  nice: 'Nice is a personal judgement with no agreed criteria.',
  'eye-catching': 'Eye-catching is subjective. Style references are needed.',
  catchy: 'Catchy is subjective and depends on audience and tone.',
  creative: 'Creative does not specify a style, so expectations may differ.',
  unique: 'Unique has no agreed definition and can expand design exploration time.',
  'user-friendly':
    'User-friendly does not define which flows, accessibility needs, or devices matter.',
  'user friendly':
    'User friendly does not define which flows, accessibility needs, or devices matter.',
  intuitive: 'Intuitive depends on the audience and has no measurable definition.',
  easy: 'Easy depends on who the users are and what tasks they must complete.',
  fast: 'Fast could refer to delivery time or app performance. Neither is quantified.',
  quick: 'Quick does not specify an actual timeline.',
  quickly: 'Quickly does not specify an actual timeline.',
  asap: 'ASAP is not a deadline. The real date drives scope and pricing.',
  soon: 'Soon is not a deadline. A specific date is needed to plan the work.',
  urgent: 'Urgent does not give a date. Rush work may change scope or cost.',
  cheap: 'Cheap does not give a budget figure and may conflict with scope.',
  affordable: 'Affordable does not give a budget figure.',
  'low budget': 'Low budget does not give a figure to plan scope against.',
  some: 'Some is not a quantity. Count-based scope (pages, items) is undefined.',
  few: 'A few is not a quantity. Count-based scope is undefined.',
  'a lot': 'A lot is not a quantity. Count-based scope is undefined.',
  etc: '"Etc." implies extra requirements that were never listed.',
  'and so on': 'Implies extra requirements that were never listed.',
  'something like': 'Implies a reference without saying what to match or how closely.',
  'like amazon': 'Comparisons to large platforms hide a very large feature set.',
  'like uber': 'Comparisons to large platforms hide a very large feature set.',
  'like instagram': 'Comparisons to large platforms hide a very large feature set.',
  responsive:
    'Responsive is common but should confirm which devices and breakpoints matter.',
  scalable: 'Scalable does not define expected traffic or growth targets.',
  secure: 'Secure does not define which standards or data protections are required.',
  seo: 'SEO expectations (rankings, keywords, ongoing work) are undefined.',
  jaldi: '"Jaldi" (quickly) is not a deadline. A specific date is needed.',
  achha: '"Achha" (good) is a subjective judgement with no agreed criteria.',
  badhiya: '"Badhiya" (great) is a subjective judgement with no agreed criteria.',
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const TERM_PATTERN = new RegExp(
  `(^|[^a-z0-9])(${Object.keys(VAGUE_TERMS)
    .sort((a, b) => b.length - a.length)
    .map(escapeRegex)
    .join('|')})(?=$|[^a-z0-9])`,
  'gi',
)

export interface DetectedVagueTerm {
  term: string
  quote: string
  risk: string
}

export function detectVagueTerms(text: string): DetectedVagueTerm[] {
  const found = new Map<string, DetectedVagueTerm>()
  for (const match of text.matchAll(TERM_PATTERN)) {
    const original = match[2]
    const key = original.toLowerCase()
    if (found.has(key)) continue
    found.set(key, { term: original, quote: original, risk: VAGUE_TERMS[key] })
  }
  return [...found.values()]
}
