'use client'

import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CopyButton } from './copy-button'

interface VerifiedBriefProps {
  initialBrief: string
}

export function VerifiedBrief({ initialBrief }: VerifiedBriefProps) {
  const [brief, setBrief] = useState(initialBrief)
  const edited = brief !== initialBrief
  const tbcCount = (brief.match(/To Be Confirmed/g) ?? []).length

  return (
    <section id="brief" aria-labelledby="brief-heading" className="flex scroll-mt-24 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 id="brief-heading" className="text-lg font-semibold">
            Verified brief
          </h2>
          <p className="text-sm text-muted-foreground">
            Only confirmed facts. {tbcCount} {tbcCount === 1 ? 'item' : 'items'} marked To Be
            Confirmed. Edit freely, e.g. to add notes from a call.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {edited && (
            <Button type="button" variant="ghost" size="sm" onClick={() => setBrief(initialBrief)}>
              <RotateCcw aria-hidden="true" />
              Reset
            </Button>
          )}
          <CopyButton getText={() => brief} label="Copy brief" variant="default" />
        </div>
      </div>
      <label htmlFor="brief-editor" className="sr-only">
        Editable verified brief
      </label>
      <textarea
        id="brief-editor"
        value={brief}
        onChange={(event) => setBrief(event.target.value)}
        rows={Math.min(28, Math.max(12, brief.split('\n').length + 1))}
        spellCheck
        className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 font-mono text-sm leading-relaxed text-card-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
      />
    </section>
  )
}
