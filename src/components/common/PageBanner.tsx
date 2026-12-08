import type { LucideIcon } from 'lucide-react'

type PageBannerProps = {
  icon: LucideIcon
  category: string
  title: string
  description: string
  stat?: { label: string; value: string | number }
}

export function PageBanner({ icon: Icon, category, title, description, stat }: PageBannerProps) {
  return (
    <div
      className="rounded-2xl px-6 py-5 flex items-center gap-5 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 60%, #60a5fa 100%)' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -right-10 -top-10 w-52 h-52 rounded-full opacity-10"
        style={{ backgroundColor: '#ffffff' }}
      />
      <div
        className="absolute right-20 top-6 w-28 h-28 rounded-full opacity-10"
        style={{ backgroundColor: '#ffffff' }}
      />

      {/* Icon box */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
        style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
      >
        <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0 relative">
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-0.5"
          style={{ color: '#bfdbfe' }}
        >
          {category}
        </p>
        <h1 className="text-lg font-bold text-white leading-tight">{title}</h1>
        <p className="text-sm mt-0.5" style={{ color: '#bfdbfe' }}>
          {description}
        </p>
      </div>

      {/* Optional stat */}
      {stat && (
        <div className="hidden sm:block shrink-0 text-center relative">
          <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: '#bfdbfe' }}>
            {stat.label}
          </p>
          <p className="text-2xl font-black text-white">{stat.value}</p>
        </div>
      )}
    </div>
  )
}
