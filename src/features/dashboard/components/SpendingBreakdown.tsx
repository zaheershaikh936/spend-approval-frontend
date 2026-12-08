'use client'

import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from 'recharts'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import type { SpendingBreakdown as SpendingBreakdownType, SpendingRow } from '../types'

type Tab = 'category' | 'project' | 'trip'

const TABS: { key: Tab; label: string }[] = [
  { key: 'category', label: 'Category' },
  { key: 'project', label: 'IT Project' },
  { key: 'trip', label: 'Travel' },
]

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}

function formatShort(amount: number) {
  if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`
  if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)}k`
  return String(amount)
}

const BAR_COLORS = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe']

type SpendingChartProps = { rows: SpendingRow[] }

function SpendingChart({ rows }: SpendingChartProps) {
  if (!rows.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-2">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
            <path d="M3 3v18h18M7 16l4-4 4 4 4-7" />
          </svg>
        </div>
        <p className="text-sm text-muted-foreground">No spending data yet.</p>
      </div>
    )
  }

  const data = rows.slice(0, 6).map((r) => ({
    name: r.name.length > 12 ? r.name.slice(0, 10) + '…' : r.name,
    fullName: r.name,
    amount: r.amount,
    count: r.count,
    currency: r.currency,
  }))

  const chartConfig: ChartConfig = {
    amount: { label: 'Spend' },
  }

  return (
    <div className="flex flex-col gap-4">
      <ChartContainer config={chartConfig} className="h-[200px] w-full">
        <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="#f1f5f9" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickFormatter={formatShort}
          />
          <ChartTooltip
            cursor={{ fill: '#f8fafc', radius: 6 }}
            content={
              <ChartTooltipContent
                formatter={(value, _name, item) =>
                  formatAmount(Number(value), item.payload.currency)
                }
                labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName ?? ''}
              />
            }
          />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={40}>
            {data.map((_, i) => (
              <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>

      {/* Legend rows */}
      <div className="flex flex-col gap-1">
        {rows.slice(0, 5).map((row, i) => {
          const max = Math.max(...rows.map((r) => r.amount))
          const pct = Math.round((row.amount / max) * 100)
          return (
            <div key={row.name} className="flex items-center gap-3">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: BAR_COLORS[i % BAR_COLORS.length] }}
              />
              <span className="text-xs text-muted-foreground flex-1 truncate">{row.name}</span>
              <span className="text-xs font-semibold tabular-nums" style={{ color: '#0f172a' }}>
                {formatAmount(row.amount, row.currency)}
              </span>
              <span className="text-[10px] text-muted-foreground w-7 text-right">{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

type SpendingBreakdownProps = { spending: SpendingBreakdownType }

export function SpendingBreakdown({ spending }: SpendingBreakdownProps) {
  const [tab, setTab] = useState<Tab>('category')

  const rows = tab === 'category' ? spending.by_category
    : tab === 'project' ? spending.by_project
    : spending.by_trip

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Spending breakdown</CardTitle>
      </CardHeader>
      <CardContent className="gap-4">
        {/* Tab switcher */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200"
              style={
                tab === key
                  ? { backgroundColor: '#fff', color: '#1d4ed8', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }
                  : { color: '#64748b' }
              }
            >
              {label}
            </button>
          ))}
        </div>

        <SpendingChart rows={rows} />
      </CardContent>
    </Card>
  )
}
