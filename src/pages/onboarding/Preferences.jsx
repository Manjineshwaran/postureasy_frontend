import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Clock, Dumbbell, Calendar, MapPin, Sparkles, Star } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Stepper from '../../components/ui/Stepper'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import './Onboarding.css'

const DAYS = ['2 days', '3 days', '4 days', '5 days', '6 days']
const DURATIONS = ['20 mins', '30 mins', '45 mins', '60 mins', '90 mins+']
const LOCATIONS = [
  { id: 'home', label: 'At Home', icon: '🏠' },
  { id: 'gym', label: 'At Gym', icon: '🏋️' },
  { id: 'hybrid', label: 'Hybrid', icon: '🔄' },
]
const EQUIPMENT = [
  { id: 'none', label: 'No Equipment', icon: '🙌' },
  { id: 'basic', label: 'Basic (Dumbbells, Bands)', icon: '🏋️' },
  { id: 'full', label: 'Full Gym Equipment', icon: '💪' },
]

export default function Preferences() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()

  const features = [
    { icon: <Clock size={18} />, title: 'Flexible Scheduling', desc: 'Work out on your own time' },
    { icon: <Dumbbell size={18} />, title: 'Smart Equipment Match', desc: 'Exercises matched to what you have' },
    { icon: <Calendar size={18} />, title: 'Weekly Structure', desc: 'Balanced plan across the week' },
  ]

  return (
    <AuthLayout
      headline="Your Time."
      headlineAccent="Your Plan."
      subtext="Set your workout schedule and preferences so our AI can build a plan that fits your lifestyle."
      features={features}
      trustBadge={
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
      }
      showBack
      backTo="/onboarding/goals"
    >
      <Stepper current={3} />
      <p className="onboarding-step">Step 3 of 4</p>
      <h2 className="onboarding-title">Let's set up your workout preferences</h2>
      <p className="onboarding-subtitle">We'll create a plan that fits your schedule and equipment</p>

      <div className="pill-section">
        <div className="pill-section__header">
          <Calendar size={18} />
          <h3>How many days do you want to workout?</h3>
        </div>
        <div className="pill-grid">
          {DAYS.map((d) => (
            <button key={d} type="button"
              className={`pill-btn ${profile.workoutDays === d.charAt(0) ? 'active' : ''}`}
              onClick={() => updateProfile({ workoutDays: d.charAt(0) })}>
              {d}
            </button>
          ))}
          <button type="button" className="pill-btn pill-btn--ai"><Star size={14} /> AI Suggest Best</button>
        </div>
      </div>

      <div className="pill-section">
        <div className="pill-section__header">
          <Clock size={18} />
          <h3>How long can you workout each day?</h3>
        </div>
        <div className="pill-grid">
          {DURATIONS.map((d) => (
            <button key={d} type="button"
              className={`pill-btn ${profile.workoutDuration === d.split(' ')[0] ? 'active' : ''}`}
              onClick={() => updateProfile({ workoutDuration: d.split(' ')[0] })}>
              {d}
            </button>
          ))}
          <button type="button" className="pill-btn pill-btn--ai"><Star size={14} /> AI Suggest Best</button>
        </div>
      </div>

      <div className="pill-section">
        <div className="pill-section__header">
          <MapPin size={18} />
          <h3>Where do you workout?</h3>
        </div>
        <div className="location-grid">
          {LOCATIONS.map((loc) => (
            <button key={loc.id} type="button"
              className={`location-card ${profile.location === loc.id ? 'active' : ''}`}
              onClick={() => updateProfile({ location: loc.id })}>
              <span className="location-card__check">✓</span>
              <div className="location-card__icon">{loc.icon}</div>
              <strong>{loc.label}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="pill-section">
        <div className="pill-section__header">
          <Dumbbell size={18} />
          <h3>What equipment do you have?</h3>
        </div>
        <div className="location-grid">
          {EQUIPMENT.map((eq) => (
            <button key={eq.id} type="button"
              className={`location-card ${profile.equipment === eq.id ? 'active' : ''}`}
              onClick={() => updateProfile({ equipment: eq.id })}>
              <span className="location-card__check">✓</span>
              <div className="location-card__icon">{eq.icon}</div>
              <strong>{eq.label}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="ai-suggest-bar">
        <Sparkles size={18} />
        <span>AI will suggest the best combination based on your goals, time and equipment</span>
        <span style={{ fontSize: '1.5rem' }}>🤖</span>
      </div>

      <div className="onboarding-actions">
        <Button variant="outline" icon={<ArrowLeft size={18} />} onClick={() => navigate('/onboarding/goals')}>Back</Button>
        <Button iconRight={<ArrowRight size={18} />} onClick={() => navigate('/onboarding/health')}>Continue</Button>
      </div>
    </AuthLayout>
  )
}
