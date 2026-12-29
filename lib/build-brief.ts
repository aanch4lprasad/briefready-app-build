import type { AnalysisResult, ConfirmedCategory } from './analysis-types'
import { PROJECT_TYPE_LABELS } from './checklists'

const CATEGORY_HEADINGS: Record<ConfirmedCategory, string> = {
  deliverable: 'Deliverables',
  feature: 'Features',
  constraint: 'Constraints',
  timeline: 'Timeline',
  responsibility: 'Responsibilities',
  context: 'Context',
}

export const TBC = 'To Be Confirmed'

export function buildBrief(result: AnalysisResult) {
  const lines: string[] = []
  lines.push(`PROJECT BRIEF: ${PROJECT_TYPE_LABELS[result.projectType]}`)
  lines.push('Built only from what the client explicitly wrote.')
  lines.push('')

  lines.push('CONFIRMED REQUIREMENTS')
  if (result.confirmed.length === 0) {
    lines.push(`- None explicitly stated. ${TBC}`)
  } else {
    for (const category of Object.keys(CATEGORY_HEADINGS) as ConfirmedCategory[]) {
      const items = result.confirmed.filter((c) => c.category === category)
      if (items.length === 0) continue
      lines.push(`${CATEGORY_HEADINGS[category]}:`)
      for (const item of items) lines.push(`- ${item.requirement}  ("${item.quote}")`)
    }
  }
  lines.push('')

  lines.push('PROJECT CHECKLIST')
  for (const item of result.covered) lines.push(`[x] ${item.label}: "${item.quote}"`)
  for (const item of result.missing) {
    const note = item.status === 'vague' && item.quote ? ` (client said "${item.quote}")` : ''
    lines.push(`[ ] ${item.label}: ${TBC}${note}`)
  }
  lines.push('')

  if (result.unclear.length > 0) {
    lines.push('NEEDS DEFINITION')
    for (const item of result.unclear) lines.push(`- "${item.term}": ${TBC}`)
  }

  return lines.join('\n').trimEnd()
}
