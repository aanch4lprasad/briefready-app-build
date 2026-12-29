'use client'

import type { AnalysisResult } from '@/lib/analysis-types'
import type { Priority } from '@/lib/checklists'
import { cn } from '@/lib/utils'

interface BreakdownProps {
  result: AnalysisResult
  onSelectQuote: (quote: string) => void
}

function QuoteButton({ quote, onSelect }: { quote: string; onSelect: (q: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(quote)}
      className="w-fit max-w-full text-left font-mono text-xs leading-relaxed text-muted-foreground underline decoration-dotted underline-offset-4 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
      aria-label={`Show source in original message: ${quote}`}
    >
      {`"${quote}"`}
    </button>
  )
}

const PRIORITY_STYLES: Record<Priority, string> = {
  high: 'bg-foreground text-background',
  medium: 'border border-foreground/40 text-foreground',
  low: 'border border-border text-muted-foreground',
}

function GroupHeading({ id, title, count, hint }: { id: string; title: React.ReactNode; count: number; hint: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border pb-2">
      <h3 id={id} className="flex items-center gap-2 font-semibold">
        {title}
        <span className="font-mono text-xs font-normal text-muted-foreground">{count}</span>
      </h3>
      <span className="text-xs text-muted-foreground">{hint}</span>
    </div>
  )
}

export function Breakdown({ result, onSelectQuote }: BreakdownProps) {
  const total = result.covered.length + result.missing.length

  return (
    <section id="breakdown" aria-labelledby="breakdown-heading" className="flex scroll-mt-24 flex-col gap-8">
      <h2 id="breakdown-heading" className="text-lg font-semibold">
        Breakdown
      </h2>

      <div className="flex flex-col gap-3" role="group" aria-labelledby="confirmed-heading">
        <GroupHeading
          id="confirmed-heading"
          title={<span className="text-confirmed">Confirmed</span>}
          count={result.confirmed.length}
          hint="verified against the message"
        />
        {result.confirmed.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nothing was stated explicitly enough to confirm.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {result.confirmed.map((item) => (
              <li key={item.id} className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium leading-relaxed">{item.requirement}</span>
                  <span className="rounded bg-confirmed-soft px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wide text-confirmed">
                    {item.category}
                  </span>
                </div>
                <QuoteButton quote={item.quote} onSelect={onSelectQuote} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-3" role="group" aria-labelledby="unclear-heading">
        <GroupHeading
          id="unclear-heading"
          title={<mark className="highlighter text-foreground">Unclear</mark>}
          count={result.unclear.length}
          hint="scope risk if left undefined"
        />
        {result.unclear.length === 0 ? (
          <p className="text-sm text-muted-foreground">No vague wording detected.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {result.unclear.map((item) => (
              <li key={item.id} className="flex flex-col gap-1">
                <span className="text-sm font-medium">
                  <mark className="highlighter text-highlight-foreground">{item.term}</mark>
                  {item.source === 'unverified' && (
                    <span className="ml-2 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                      unverified
                    </span>
                  )}
                </span>
                {item.source !== 'unverified' && <QuoteButton quote={item.quote} onSelect={onSelectQuote} />}
                <p className="text-sm leading-relaxed text-muted-foreground">{item.risk}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-3" role="group" aria-labelledby="missing-heading">
        <GroupHeading
          id="missing-heading"
          title="Missing"
          count={result.missing.length}
          hint={`${result.covered.length} of ${total} checklist items covered`}
        />
        <ul className="flex flex-col gap-3">
          {result.missing.map((item) => (
            <li key={item.id} className="flex items-start gap-3">
              <span
                className={cn(
                  'mt-0.5 w-16 shrink-0 rounded px-1.5 py-0.5 text-center font-mono text-[11px] uppercase tracking-wide',
                  PRIORITY_STYLES[item.priority],
                )}
              >
                {item.priority}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-sm font-medium">
                  {item.label}
                  <span className="ml-2 text-xs font-normal text-muted-foreground">
                    {item.status === 'vague' ? 'mentioned vaguely' : 'not mentioned'}
                  </span>
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{item.description}</span>
                {item.quote && <QuoteButton quote={item.quote} onSelect={onSelectQuote} />}
              </div>
            </li>
          ))}
        </ul>
        {result.covered.length > 0 && (
          <div className="flex flex-col gap-2 rounded-lg bg-muted px-4 py-3">
            <span className="text-xs font-medium text-muted-foreground">Checklist items already covered</span>
            <ul className="flex flex-col gap-1">
              {result.covered.map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  <span className="font-medium">{item.label}</span>
                  <QuoteButton quote={item.quote} onSelect={onSelectQuote} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
