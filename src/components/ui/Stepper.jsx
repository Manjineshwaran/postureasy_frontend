import { Check } from 'lucide-react'
import './Stepper.css'

const STEPS = [
  { id: 1, label: 'Basic Profile' },
  { id: 2, label: 'Your Goals' },
  { id: 3, label: 'Preferences' },
  { id: 4, label: 'Health & AI' },
]

export default function Stepper({ current = 1 }) {
  return (
    <div className="stepper">
      {STEPS.map((step, i) => {
        const done = step.id < current
        const active = step.id === current
        return (
          <div key={step.id} className={`stepper__item ${done ? 'stepper__item--done' : ''} ${active ? 'stepper__item--active' : ''}`}>
            <div className="stepper__circle">
              {done ? <Check size={14} strokeWidth={3} /> : step.id}
            </div>
            <span className="stepper__label">{step.label}</span>
            {i < STEPS.length - 1 && <div className="stepper__line" />}
          </div>
        )
      })}
    </div>
  )
}

export function PlanStepper({ current = 6 }) {
  const steps = [
    'Basic Profile', 'Your Goals', 'Preferences', 'Health & AI',
    'AI Plan Generated', 'Review Plan', 'Edit Plan',
  ]
  return (
    <div className="plan-stepper">
      {steps.map((label, i) => {
        const num = i + 1
        const done = num < current
        const active = num === current
        return (
          <div key={label} className={`plan-stepper__item ${done ? 'done' : ''} ${active ? 'active' : ''}`}>
            <div className="plan-stepper__dot">{done ? <Check size={10} /> : num}</div>
            <span className="plan-stepper__text">{label}</span>
          </div>
        )
      })}
    </div>
  )
}
