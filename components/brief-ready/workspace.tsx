'use client'

import { ArrowLeft } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { AnalysisResult } from '@/lib/analysis-types'
import { buildBrief } from '@/lib/build-brief'
import { Breakdown } from './breakdown'
import { QuestionsList } from './questions-list'
import { SourcePanel, type ActiveQuote } from './source-panel'
import { VerifiedBrief } from './verified-brief'

interface WorkspaceProps {
  result: AnalysisResult
  onBack: () => void
}

export function Workspace({ result, onBack }: WorkspaceProps) {
  const [activeQuote, setActiveQuote] = useState<ActiveQuote | null>(null)
  const initialBrief = useMemo(() => buildBrief(result), [result])

  const nav = [
    { href: '#brief', label: 'Brief' },
    { href: '#breakdown', label: `Breakdown` },
    { href: '#questions', label: `Questions (${result.questions.length})` },
  ]

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex min-h-14 w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2">
          <div className="flex items-center gap-3">
            <Button type="button" variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft aria-hidden="true" />
              <span className="hidden sm:inline">New request</span>
            </Button>
            <span className="font-mono text-sm font-medium tracking-tight">
              Brief<span className="text-primary">Ready</span>
            </span>
          </div>
          <dl className="flex items-center gap-4 font-mono text-xs">
            <div className="flex gap-1.5">
              <dt className="text-confirmed">Confirmed</dt>
              <dd>{result.confirmed.length}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="highlighter text-highlight-foreground">Unclear</dt>
              <dd>{result.unclear.length}</dd>
            </div>
            <div className="flex gap-1.5">
              <dt className="text-muted-foreground">Missing</dt>
              <dd>{result.missing.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-8 px-5 py-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:self-start lg:overflow-y-auto lg:pb-6">
          <SourcePanel result={result} activeQuote={activeQuote} />
        </aside>

        <div className="flex min-w-0 flex-col gap-12 pb-16">
          <nav aria-label="Sections" className="flex gap-1 rounded-lg border border-border bg-muted p-1 text-sm">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex-1 rounded-md px-3 py-1.5 text-center text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <VerifiedBrief key={initialBrief} initialBrief={initialBrief} />
          <Breakdown
            result={result}
            onSelectQuote={(quote) => setActiveQuote({ quote, nonce: Date.now() })}
          />
          <QuestionsList key={result.questions.map((q) => q.id).join()} questions={result.questions} />
        </div>
      </main>
    </div>
  )
}
