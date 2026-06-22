import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Brain, Target, TrendingUp, Sparkles } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Stepper from '../../components/ui/Stepper'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import './Onboarding.css'

const GOALS = [
  { id: 'weight-loss', title: 'Weight Loss', desc: 'Burn fat and achieve a healthier weight', icon: '🔥', color: '#F97316' },
  { id: 'muscle-gain', title: 'Muscle Gain', desc: 'Build lean muscle and get stronger', icon: '💪', color: '#0B2545' },
  { id: 'stamina', title: 'Improve Stamina', desc: 'Increase endurance and energy levels', icon: '⚡', color: '#8B5CF6' },
  { id: 'posture', title: 'Posture Correction', desc: 'Improve posture and reduce pain', icon: '🧍', color: '#00A9A5' },
  { id: 'strength', title: 'Strength', desc: 'Increase overall strength', icon: '🏋️', color: '#EF4444' },
  { id: 'flexibility', title: 'Flexibility', desc: 'Improve flexibility and mobility', icon: '🤸', color: '#22C55E' },
]

export default function Goals() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()

  const toggleGoal = (id) => {
    const goals = profile.goals.includes(id)
      ? profile.goals.filter((g) => g !== id)
      : [...profile.goals, id]
    updateProfile({ goals })
  }

  const features = [
    { icon: <Brain size={18} />, title: 'AI-Powered Plans', desc: 'Smart workouts tailored to your goals' },
    { icon: <Target size={18} />, title: 'Focused Results', desc: 'Stay consistent and see real progress' },
    { icon: <TrendingUp size={18} />, title: 'Better Every Day', desc: 'We adapt your plan as you improve' },
  ]

  const trustBadge = (
    <div className="login-trust">
      <div className="login-trust__avatars">
        {['#4ECDC4', '#0B2545', '#F97316', '#8B5CF6'].map((c, i) => (
          <div key={i} className="login-trust__avatar" style={{ background: c }} />
        ))}
      </div>
      <div>
        <p className="login-trust__text">Trusted by 10,000+ users</p>
        <p className="login-trust__rating">⭐⭐⭐⭐⭐ <strong>4.8/5</strong></p>
      </div>
    </div>
  )

  return (
    <AuthLayout
      headline="Your Goals,"
      headlineAccent="Our AI Guidance."
      subtext="Tell us what you want to achieve and we'll create the perfect plan to help you get there."
      features={features}
      trustBadge={trustBadge}
      showBack
      backTo="/onboarding/basic"
    >
      <Stepper current={2} />
      <p className="onboarding-step">Step 2 of 4</p>
      <h2 className="onboarding-title">What are your primary fitness goals?</h2>
      <p className="onboarding-subtitle">You can choose multiple goals 👇</p>

      <div className="goal-grid">
        {GOALS.map((goal) => (
          <button key={goal.id} type="button"
            className={`goal-card ${profile.goals.includes(goal.id) ? 'goal-card--selected' : ''}`}
            onClick={() => toggleGoal(goal.id)}>
            <div className="goal-card__top">
              <span className="goal-card__icon" style={{ background: `${goal.color}15`, color: goal.color }}>
                {goal.icon}
              </span>
              <span className={`goal-card__check ${profile.goals.includes(goal.id) ? 'checked' : ''}`}>
                {profile.goals.includes(goal.id) ? '✓' : ''}
              </span>
            </div>
            <strong>{goal.title}</strong>
            <p>{goal.desc}</p>
          </button>
        ))}
      </div>

      <div className="ai-suggest-bar">
        <Sparkles size={18} />
        <span>Not sure? Let our AI suggest the best goal for you</span>
        <input type="checkbox" />
      </div>

      <div className="onboarding-actions">
        <Button variant="outline" icon={<ArrowLeft size={18} />} onClick={() => navigate('/onboarding/basic')}>
          Back
        </Button>
        <Button iconRight={<ArrowRight size={18} />} onClick={() => navigate('/onboarding/preferences')}>
          Continue
        </Button>
      </div>
    </AuthLayout>
  )
}
