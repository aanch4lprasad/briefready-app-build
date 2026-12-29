'use client'

import { ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROJECT_TYPES, PROJECT_TYPE_LABELS, type ProjectType } from '@/lib/checklists'
import { cn } from '@/lib/utils'

const MAX_LENGTH = 8000

const SAMPLES: { label: string; type: ProjectType; text: string }[] = [
  {
    label: 'Photography portfolio',
    type: 'website',
    text: 'Hi! I want a portfolio website for my photography. Keep it clean and professional. Need it ASAP.',
  },
  {
    label: 'Restaurant ordering app',
    type: 'mobile-app',
    text: 'Build a simple app for my restaurant where customers can order food. Make it user-friendly.',
  },
  {
    label: 'Cafe launch posters',
    type: 'design-job',
    text: 'hey, we are opening a new cafe next month in Pune. need some posters and instagram posts, something modern and eye-catching. our colours are green and white. budget is low tbh. jaldi chahiye',
  },
]

interface InputViewProps {
  message: string
  projectType: ProjectType
  loading: boolean
  error: string | null
  onMessageChange: (value: string) => void
  onProjectTypeChange: (value: ProjectType) => void
  onSubmit: () => void
}

export function InputView({
  message,
  projectType,
  loading,
  error,
  onMessageChange,
  onProjectTypeChange,
  onSubmit,
}: InputViewProps) {
  const canSubmit = message.trim().length >= 10 && !loading

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-10 px-5 py-10 md:py-16">
      <header className="flex items-center justify-between">
        <span className="font-mono text-sm font-medium tracking-tight">
          Brief<span className="text-primary">Ready</span>
        </span>
        <span className="font-mono text-xs text-muted-foreground">no login · nothing saved</span>
      </header>

      <section className="flex flex-col gap-4">
        <h1 className="text-pretty text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          {'Clients say '}
          <mark className="highlighter text-foreground">{'"simple"'}</mark>
          {'. You need specifics.'}
        </h1>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Paste the raw message exactly as it arrived. BriefReady pulls out only what the client
          actually wrote, flags vague wording, checks it against a fixed checklist, and drafts
          the questions to send back.
        </p>
      </section>

      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault()
          if (canSubmit) onSubmit()
        }}
      >
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="client-message" className="text-sm font-medium">
              Client message
            </label>
            <span className="font-mono text-xs text-muted-foreground">
              {message.length}/{MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="client-message"
            value={message}
            maxLength={MAX_LENGTH}
            onChange={(event) => onMessageChange(event.target.value)}
            rows={9}
            placeholder="Paste the WhatsApp, email, or DM text here…"
            className="w-full resize-y rounded-lg border border-input bg-card px-4 py-3 text-base leading-relaxed shadow-xs outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Try a sample:</span>
            {SAMPLES.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => {
                  onMessageChange(sample.text)
                  onProjectTypeChange(sample.type)
                }}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Project type</legend>
          <div className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-muted p-1">
            {PROJECT_TYPES.map((type) => (
              <label
                key={type}
                className={cn(
                  'flex cursor-pointer items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ring',
                  projectType === type
                    ? 'bg-card text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <input
                  type="radio"
                  name="project-type"
                  value={type}
                  checked={projectType === type}
                  onChange={() => onProjectTypeChange(type)}
                  className="sr-only"
                />
                {PROJECT_TYPE_LABELS[type]}
              </label>
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" disabled={!canSubmit} className="h-12 text-base">
          {loading ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Analyzing request…
            </>
          ) : (
            <>
              Analyze Request
              <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <footer className="mt-auto grid grid-cols-1 gap-4 border-t border-border pt-6 text-sm sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-confirmed">Confirmed</span>
          <span className="leading-relaxed text-muted-foreground">
            Only with a verbatim quote from the message.
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-medium">
            <mark className="highlighter text-foreground">Unclear</mark>
          </span>
          <span className="leading-relaxed text-muted-foreground">
            Vague words that put scope at risk.
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-medium">Missing</span>
          <span className="leading-relaxed text-muted-foreground">
            Checked against a fixed list for the project type.
          </span>
        </div>
      </footer>
    </main>
  )
}
