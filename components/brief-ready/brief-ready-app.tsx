'use client'

import { useState } from 'react'
import type { AnalysisResult } from '@/lib/analysis-types'
import type { ProjectType } from '@/lib/checklists'
import { InputView } from './input-view'
import { Workspace } from './workspace'

export function BriefReadyApp() {
  const [message, setMessage] = useState('')
  const [projectType, setProjectType] = useState<ProjectType>('website')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function analyze() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, projectType }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || !data) {
        throw new Error(data?.error ?? 'Something went wrong. Please try again.')
      }
      setResult(data as AnalysisResult)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    return <Workspace result={result} onBack={() => setResult(null)} />
  }

  return (
    <InputView
      message={message}
      projectType={projectType}
      loading={loading}
      error={error}
      onMessageChange={setMessage}
      onProjectTypeChange={setProjectType}
      onSubmit={analyze}
    />
  )
}
