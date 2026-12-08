'use client'

import { Card, CardContent } from '@/components/ui/card'
import { LordIcon } from '@lordicon/react'
import { cn } from 'cn'

type StatCardProps = {
  label: string
  value: string
  iconSrc: string
  iconColor: string
  iconBg: string
  trend?: string
  accent?: boolean
  index?: number
}

export function StatCard({ label, value, iconSrc, iconColor, iconBg, trend, accent, index = 0 }: StatCardProps) {
  return (
    <Card
      size="sm"
      className={cn(
        'group cursor-default transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg animate-in fade-in-0 slide-in-from-bottom-3',
        accent && 'ring-2 ring-blue-100'
      )}
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both', animationDuration: '400ms' }}
    >
      <CardContent className="gap-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <span
            className="text-[11px] font-semibold uppercase tracking-widest leading-tight pt-0.5"
            style={{ color: '#94a3b8' }}
          >
            {label}
          </span>

          {/* Lordicon animated box */}
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-md"
            style={{ backgroundColor: iconBg }}
          >
            <LordIcon
              src={iconSrc}
              trigger="in"
              colors={{ primary: iconColor, secondary: iconColor }}
              style={{ width: 28, height: 28 }}
            />
          </div>
        </div>

        {/* Value + trend */}
        <div className="flex items-end justify-between gap-2">
          <span className="text-2xl font-black leading-none tracking-tight" style={{ color: '#0f172a' }}>
            {value}
          </span>
          {trend && (
            <span className="text-xs mb-0.5 leading-none" style={{ color: '#94a3b8' }}>
              {trend}
            </span>
          )}
        </div>

        {/* Live dot for accent card */}
        {accent && (
          <div className="flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span
                className="animate-ping absolute inline-flex size-full rounded-full opacity-60"
                style={{ backgroundColor: '#3b82f6' }}
              />
              <span
                className="relative inline-flex rounded-full size-2"
                style={{ backgroundColor: '#2563eb' }}
              />
            </span>
            <span className="text-[11px] font-medium" style={{ color: '#94a3b8' }}>
              live
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
