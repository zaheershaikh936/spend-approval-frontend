import { Check } from 'lucide-react'

type Step = {
  label: string
  icon: React.ReactNode
}

type FormStepperProps = {
  steps: Step[]
  currentStep: number
}

export function FormStepper({ steps, currentStep }: FormStepperProps) {
  return (
    <div className="flex items-center justify-center gap-0 w-full px-2">
      {steps.map((step, i) => {
        const done = i < currentStep
        const active = i === currentStep

        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            {/* Step */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300"
                style={{
                  backgroundColor: done ? '#16a34a' : active ? '#2563eb' : '#f1f5f9',
                  boxShadow: active ? '0 4px 14px rgba(37,99,235,0.3)' : done ? '0 4px 10px rgba(22,163,74,0.2)' : 'none',
                }}
              >
                {done ? (
                  <Check size={22} strokeWidth={2.5} style={{ color: '#fff' }} />
                ) : (
                  <span style={{ color: active ? '#fff' : '#94a3b8' }}>{step.icon}</span>
                )}
              </div>
              <span
                className="text-[11px] font-semibold text-center leading-tight max-w-[70px]"
                style={{ color: active ? '#1d4ed8' : done ? '#16a34a' : '#94a3b8' }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                className="flex-1 h-0.5 mx-1 mb-6 rounded-full transition-all duration-500"
                style={{ backgroundColor: i < currentStep ? '#16a34a' : '#e2e8f0' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
