'use client'

import { useState } from 'react'
import type { ClarifyingQuestion } from '@/lib/analysis-types'
import { cn } from '@/lib/utils'
import { CopyButton } from './copy-button'

interface QuestionsListProps {
  questions: ClarifyingQuestion[]
}

export function QuestionsList({ questions }: QuestionsListProps) {
  const [drafts, setDrafts] = useState(() => questions.map((q) => q.question))

  const allText = () =>
    [
      'Thanks for reaching out! Before I get started, could you help me with a few quick questions?',
      '',
      ...drafts.map((q, i) => `${i + 1}. ${q}`),
    ].join('\n')

  return (
    <section id="questions" aria-labelledby="questions-heading" className="flex scroll-mt-24 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="questions-heading" className="text-lg font-semibold">
            Questions for the client
          </h2>
          <p className="text-sm text-muted-foreground">Most blocking first. Click to edit.</p>
        </div>
        <CopyButton getText={allText} label="Copy all" variant="default" />
      </div>

      <ol className="flex flex-col gap-2">
        {drafts.map((draft, index) => {
          const priority = questions[index]?.priority ?? 'medium'
          return (
            <li
              key={questions[index]?.id ?? index}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-3 shadow-xs"
            >
              <span
                className={cn(
                  'mt-1.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs',
                  priority === 'high' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                )}
                aria-label={`Question ${index + 1}, ${priority} priority`}
              >
                {index + 1}
              </span>
              <label htmlFor={`question-${index}`} className="sr-only">
                Question {index + 1}
              </label>
              <textarea
                id={`question-${index}`}
                value={draft}
                onChange={(event) => {
                  const next = [...drafts]
                  next[index] = event.target.value
                  setDrafts(next)
                }}
                rows={Math.max(2, Math.ceil(draft.length / 70))}
                className="min-w-0 flex-1 resize-none rounded-md bg-transparent px-2 py-1 text-sm leading-relaxed outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <CopyButton
                getText={() => drafts[index]}
                size="icon-sm"
                variant="ghost"
                srLabel={`Copy question ${index + 1}`}
              />
            </li>
          )
        })}
      </ol>
    </section>
  )
}
