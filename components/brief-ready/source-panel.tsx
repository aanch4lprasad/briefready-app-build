'use client'

import { useEffect, useMemo, useRef } from 'react'
import type { AnalysisResult } from '@/lib/analysis-types'
import { PROJECT_TYPE_LABELS } from '@/lib/checklists'
import { findQuoteRange } from '@/lib/text-match'
import { cn } from '@/lib/utils'

export interface ActiveQuote {
  quote: string
  nonce: number
}

interface SourcePanelProps {
  result: AnalysisResult
  activeQuote: ActiveQuote | null
}

type Kind = 'confirmed' | 'unclear' | 'active'

interface Segment {
  text: string
  kinds: Set<Kind>
}

function buildSegments(text: string, ranges: { start: number; end: number; kind: Kind }[]) {
  const bounds = new Set<number>([0, text.length])
  for (const r of ranges) {
    bounds.add(r.start)
    bounds.add(r.end)
  }
  const points = [...bounds].sort((a, b) => a - b)
  const segments: Segment[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const start = points[i]
    const end = points[i + 1]
    if (end <= start) continue
    const kinds = new Set<Kind>()
    for (const r of ranges) if (r.start <= start && r.end >= end) kinds.add(r.kind)
    segments.push({ text: text.slice(start, end), kinds })
  }
  return segments
}

export function SourcePanel({ result, activeQuote }: SourcePanelProps) {
  const activeRef = useRef<HTMLSpanElement | null>(null)

  const segments = useMemo(() => {
    const ranges: { start: number; end: number; kind: Kind }[] = []
    for (const item of result.unclear) {
      const r = findQuoteRange(result.message, item.term) ?? findQuoteRange(result.message, item.quote)
      if (r) ranges.push({ ...r, kind: 'unclear' })
    }
    for (const item of result.confirmed) {
      const r = findQuoteRange(result.message, item.quote)
      if (r) ranges.push({ ...r, kind: 'confirmed' })
    }
    if (activeQuote) {
      const r = findQuoteRange(result.message, activeQuote.quote)
      if (r) ranges.push({ ...r, kind: 'active' })
    }
    return buildSegments(result.message, ranges)
  }, [result, activeQuote])

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activeQuote])

  let attachedActiveRef = false

  return (
    <section aria-labelledby="source-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id="source-heading" className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Original message
        </h2>
        <span className="rounded-full border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
          {PROJECT_TYPE_LABELS[result.projectType]}
        </span>
      </div>

      <blockquote className="whitespace-pre-wrap rounded-lg border border-border bg-card p-5 text-base leading-loose text-card-foreground shadow-xs md:text-lg">
        {segments.map((segment, index) => {
          const isActive = segment.kinds.has('active')
          const ref = isActive && !attachedActiveRef ? activeRef : undefined
          if (ref) attachedActiveRef = true
          return (
            <span
              key={`${index}-${activeQuote?.nonce ?? 0}`}
              ref={ref}
              className={cn(
                segment.kinds.has('confirmed') &&
                  'underline decoration-confirmed decoration-2 underline-offset-[6px]',
                segment.kinds.has('unclear') && 'highlighter text-highlight-foreground',
                isActive && 'source-active rounded-sm bg-confirmed-soft',
              )}
            >
              {segment.text}
            </span>
          )
        })}
      </blockquote>

      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Legend">
        <li className="flex items-center gap-2">
          <span className="underline decoration-confirmed decoration-2 underline-offset-4">confirmed</span>
          <span>stated by client</span>
        </li>
        <li className="flex items-center gap-2">
          <span className="highlighter text-highlight-foreground">vague</span>
          <span>needs definition</span>
        </li>
        <li>Click any quote on the right to locate it here.</li>
      </ul>
    </section>
  )
}
