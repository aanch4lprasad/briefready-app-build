import type { Priority, ProjectType } from './checklists'

export const CONFIRMED_CATEGORIES = [
  'deliverable',
  'feature',
  'constraint',
  'timeline',
  'responsibility',
  'context',
] as const
export type ConfirmedCategory = (typeof CONFIRMED_CATEGORIES)[number]

export interface ConfirmedItem {
  id: string
  requirement: string
  category: ConfirmedCategory
  quote: string
}

export interface UnclearItem {
  id: string
  term: string
  quote: string
  risk: string
  source: 'model' | 'detector' | 'unverified'
}

export interface MissingItem {
  id: string
  label: string
  description: string
  priority: Priority
  status: 'absent' | 'vague'
  quote?: string
}

export interface CoveredItem {
  id: string
  label: string
  quote: string
}

export interface ClarifyingQuestion {
  id: string
  question: string
  priority: Priority
}

export interface AnalysisResult {
  projectType: ProjectType
  message: string
  confirmed: ConfirmedItem[]
  unclear: UnclearItem[]
  missing: MissingItem[]
  covered: CoveredItem[]
  questions: ClarifyingQuestion[]
}
