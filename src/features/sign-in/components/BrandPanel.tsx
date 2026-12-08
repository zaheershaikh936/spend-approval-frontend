function OrvaneLogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="white" fillOpacity="0.15" />
      <circle cx="16" cy="16" r="6" stroke="white" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="2" fill="white" />
    </svg>
  )
}

function ApprovalFlow() {
  const steps = ['Submitted', 'Approved', 'Paid'] as const
  return (
    <div className="flex flex-col gap-0">
      {steps.map((step, i) => (
        <div key={step} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className="mt-0.5 size-2.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.2)', outline: '1px solid rgba(255,255,255,0.3)' }} />
            {i < steps.length - 1 && <div className="w-px h-7" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />}
          </div>
          <span className="text-sm leading-none mt-0.5" style={{ color: '#bfdbfe' }}>{step}</span>
        </div>
      ))}
    </div>
  )
}

export function BrandPanel() {
  return (
    <div
      className="hidden lg:flex flex-col justify-between p-12 text-white relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 60%, #60a5fa 100%)' }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative flex items-center gap-3">
        <OrvaneLogoMark />
        <span className="text-sm font-semibold tracking-tight text-white">Orvane Group</span>
      </div>

      <div className="relative flex flex-col gap-10">
        <ApprovalFlow />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4" style={{ color: '#bfdbfe' }}>
            Spend Approval
          </p>
          <h2 className="text-[2rem] font-semibold leading-[1.15] tracking-tight text-white">
            Every purchase,<br />properly approved.
          </h2>
          <p className="mt-4 text-sm leading-relaxed max-w-[22rem]" style={{ color: '#bfdbfe' }}>
            Submit and track company spending from first ask to Finance sign-off — on desktop or on the go.
          </p>
        </div>
      </div>

      <p className="relative text-xs" style={{ color: 'rgba(191,219,254,0.5)' }}>© 2026 Orvane Group</p>
    </div>
  )
}
