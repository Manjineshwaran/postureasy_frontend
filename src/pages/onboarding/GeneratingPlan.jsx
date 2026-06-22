import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, User, Dumbbell, List, Sparkles, Brain, Shield, Target, TrendingUp, Lightbulb } from 'lucide-react'
import Logo from '../../components/ui/Logo'
import heroImg from '../../assets/hero.png'
import './GeneratingPlan.css'

const STEPS = [
  { label: 'Analyzing your profile', icon: <User size={18} />, delay: 800 },
  { label: 'Designing your workout plan', icon: <Dumbbell size={18} />, delay: 1600 },
  { label: 'Selecting best exercises', icon: <List size={18} />, delay: 2400 },
  { label: 'Personalizing & optimizing', icon: <Sparkles size={18} />, delay: 3200 },
]

export default function GeneratingPlan() {
  const navigate = useNavigate()
  const [completed, setCompleted] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timers = STEPS.map((step, i) =>
      setTimeout(() => {
        setCompleted(i + 1)
        setProgress(((i + 1) / STEPS.length) * 100)
      }, step.delay)
    )
    const nav = setTimeout(() => navigate('/plan/review'), 4000)
    return () => { timers.forEach(clearTimeout); clearTimeout(nav) }
  }, [navigate])

  const features = [
    { icon: <Brain size={18} />, title: 'AI-Powered Analysis', desc: 'Understanding your body, goals and preferences' },
    { icon: <Shield size={18} />, title: 'Smart Personalization', desc: 'Selecting the best exercises and workout split' },
    { icon: <Target size={18} />, title: 'Goal Optimized', desc: 'Designing a plan that\'s realistic and effective' },
    { icon: <TrendingUp size={18} />, title: 'Progress Focused', desc: 'Planning tracking and adjustments' },
  ]

  return (
    <div className="generating">
      <header className="generating__header">
        <Logo />
        <span className="generating__help">Need help? <a href="#">Contact Support</a></span>
      </header>

      <div className="generating__body">
        <div className="generating__left">
          <span className="generating__badge">Step 5 of 5</span>
          <h1>Your AI plan is being created <Sparkles size={24} className="generating__sparkle" /></h1>
          <p>Our AI is analyzing your details and building the perfect regimen for your goals and lifestyle.</p>
          <ul className="generating__features">
            {features.map((f, i) => (
              <li key={i}>
                <div className="generating__feature-icon">{f.icon}</div>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <img src={heroImg} alt="" className="generating__hero" />
        </div>

        <div className="generating__card">
          <div className="generating__logo-ring">
            <div className="generating__logo-inner">
              <Logo size="sm" />
            </div>
          </div>
          <h2>Building your personalized AI regimen...</h2>
          <p className="generating__time">This usually takes less than 30 seconds</p>

          <div className="generating__steps">
            {STEPS.map((step, i) => (
              <div key={i} className={`generating__step ${i < completed ? 'done' : ''} ${i === completed ? 'loading' : ''}`}>
                <span className="generating__step-icon">{step.icon}</span>
                <span>{step.label}</span>
                {i < completed ? <Check size={18} className="generating__check" /> :
                  i === completed ? <div className="generating__spinner" /> : null}
              </div>
            ))}
          </div>

          <div className="generating__tip">
            <Lightbulb size={20} />
            <div>
              <strong>Good things take a moment!</strong>
              <p>We're making sure your plan is safe, effective and tailored just for you.</p>
            </div>
            <span className="generating__tip-emoji">🖥️🌳</span>
          </div>

          <div className="generating__progress">
            <div className="generating__progress-bar" style={{ width: `${progress}%` }} />
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
