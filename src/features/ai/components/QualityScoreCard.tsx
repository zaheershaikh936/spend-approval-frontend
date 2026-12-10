'use client'

import { useEffect } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import type { QualityScoreResult, ScoreRequestInput } from '../hooks/useQualityScore'
import { useQualityScore } from '../hooks/useQualityScore'

type Props = {
  input: ScoreRequestInput
}

const VERDICT_COLORS = {
  good:       { ring: '#16a34a', bg: '#f0fdf4', text: '#15803d', label: 'Strong request' },
  needs_work: { ring: '#d97706', bg: '#fffbeb', text: '#b45309', label: 'Could be stronger' },
  poor:       { ring: '#dc2626', bg: '#fef2f2', text: '#b91c1c', label: 'Needs more detail' },
}

function ScoreRing({ score, verdict }: { score: number; verdict: QualityScoreResult['verdict'] }) {
  const pct = (score / 10) * 100
  const r = 22
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  const color = VERDICT_COLORS[verdict].ring

  return (
    <div className="relative flex items-center justify-center" style={{ width: 60, height: 60 }}>
      <svg width={60} height={60} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={30} cy={30} r={r} fill="none" stroke="#e2e8f0" strokeWidth={5} />
        <circle
          cx={30} cy={30} r={r}
          fill="none"
          stroke={color}
          strokeWidth={5}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <span
        className="absolute text-base font-bold"
        style={{ color }}
      >
        {score}
      </span>
    </div>
  )
}

export function QualityScoreCard({ input }: Props) {
  const { scoreRequest, isLoading, result, error } = useQualityScore()

  useEffect(() => {
    if (input.description.length >= 5 && input.business_reason.length >= 10 && input.amount > 0) {
      scoreRequest(input)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-100 px-4 py-3 flex items-center gap-3">
        <Loader2 size={16} className="animate-spin text-primary shrink-0" />
        <span className="text-sm text-muted-foreground">Scoring your request with AI…</span>
      </div>
    )
  }

  if (error || !result) return null

  const colors = VERDICT_COLORS[result.verdict]

  return (
    <div
      className="rounded-xl border px-4 py-3 flex flex-col gap-3"
      style={{ borderColor: colors.ring + '40', backgroundColor: colors.bg }}
    >
      {/* Header row */}
      <div className="flex items-center gap-3">
        <ScoreRing score={result.score} verdict={result.verdict} />
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <Sparkles size={13} style={{ color: colors.ring }} />
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: colors.text }}>
              AI Quality Score
            </span>
          </div>
          <span className="text-sm font-semibold" style={{ color: colors.ring }}>
            {colors.label}
          </span>
        </div>
      </div>

      {/* Feedback chips */}
      {result.feedback.length > 0 && (
        <div className="flex flex-col gap-1.5 pl-1">
          {result.feedback.map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-0.5 shrink-0 text-xs" style={{ color: colors.ring }}>•</span>
              <span className="text-xs" style={{ color: colors.text }}>{tip}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
