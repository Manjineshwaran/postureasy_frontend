import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Shield, Brain, Target, Sparkles } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Stepper from '../../components/ui/Stepper'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import './Onboarding.css'
import './HealthAI.css'

const INJURIES = [
  { id: 'shoulder', label: 'Shoulder Pain', icon: '🦴' },
  { id: 'back', label: 'Lower Back Pain', icon: '🔴' },
  { id: 'knee', label: 'Knee Pain', icon: '🦵' },
  { id: 'neck', label: 'Neck Pain', icon: '😣' },
  { id: 'ankle', label: 'Ankle Pain', icon: '🦶' },
  { id: 'wrist', label: 'Wrist Pain', icon: '✋' },
]

const AI_PREFS = [
  { key: 'autoAdjust', icon: <Brain size={18} />, title: 'Auto-adjust my plan weekly', desc: 'AI updates based on your progress' },
  { key: 'substitutions', icon: <Target size={18} />, title: 'Recommend exercise substitutions', desc: 'Smart alternatives when needed' },
  { key: 'voiceCoaching', icon: <Sparkles size={18} />, title: 'Voice coaching enabled', desc: 'Real-time audio guidance' },
]

export default function HealthAI() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()

  const toggleInjury = (id) => {
    const injuries = profile.injuries.includes(id)
      ? profile.injuries.filter((i) => i !== id)
      : [...profile.injuries, id]
    updateProfile({ injuries, noPain: false })
  }

  const togglePref = (key) => {
    updateProfile({
      aiPreferences: { ...profile.aiPreferences, [key]: !profile.aiPreferences[key] },
    })
  }

  const features = [
    { icon: <Shield size={18} />, title: 'Safe & Effective', desc: 'Plans designed around your limitations' },
    { icon: <Brain size={18} />, title: 'AI-Powered Adjustments', desc: 'Smart modifications for your body' },
    { icon: <Target size={18} />, title: 'Better Long-Term Results', desc: 'Sustainable progress without injury' },
  ]

  return (
    <AuthLayout
      headline="Let's make your plan"
      headlineAccent="safe, smart & personalized."
      subtext="Tell us about any physical constraints so our AI can create a plan that's safe and effective for you."
      features={features}
      trustBadge={
        <div className="health-privacy">
          <Shield size={16} />
          <div>
            <strong>Your health data is private</strong>
            <p>We never share your information. <a href="#">Learn more →</a></p>
          </div>
        </div>
      }
      showBack
      backTo="/onboarding/preferences"
    >
      <Stepper current={4} />
      <p className="onboarding-step">Step 4 of 4</p>
      <h2 className="onboarding-title">Anything we should know for a safer plan?</h2>
      <p className="onboarding-subtitle">This helps our AI create a plan that's safe and tailored for you</p>

      <div className="health-grid">
        <div>
          <h3 className="health-section-title">Physical Constraints / Injuries</h3>
          <p className="health-section-sub">Select all that apply</p>
          <div className="injury-grid">
            {INJURIES.map((inj) => (
              <button key={inj.id} type="button"
                className={`injury-card ${profile.injuries.includes(inj.id) ? 'active' : ''}`}
                onClick={() => toggleInjury(inj.id)}>
                <span>{inj.icon}</span>
                <span>{inj.label}</span>
              </button>
            ))}
          </div>
          <button type="button"
            className={`no-pain-card ${profile.noPain ? 'active' : ''}`}
            onClick={() => updateProfile({ noPain: true, injuries: [] })}>
            <span>✅</span> No Pain / I'm All Good
          </button>
          <div className="health-other">
            <label>Other (Please specify)</label>
            <textarea placeholder="Any other conditions we should know about..."
              value={profile.otherNotes}
              onChange={(e) => updateProfile({ otherNotes: e.target.value })}
              maxLength={120} />
            <span className="char-count">{profile.otherNotes.length}/120</span>
          </div>
        </div>

        <div>
          <h3 className="health-section-title">AI Preferences</h3>
          <p className="health-section-sub">How would you like AI to support you?</p>
          <div className="ai-prefs">
            {AI_PREFS.map((pref) => (
              <div key={pref.key} className="ai-pref-row">
                <div className="ai-pref-row__icon">{pref.icon}</div>
                <div className="ai-pref-row__text">
                  <strong>{pref.title}</strong>
                  <p>{pref.desc}</p>
                </div>
                <label className="toggle">
                  <input type="checkbox" checked={profile.aiPreferences[pref.key]}
                    onChange={() => togglePref(pref.key)} />
                  <span className="toggle__slider" />
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="onboarding-actions" style={{ marginTop: 24 }}>
        <Button variant="outline" icon={<ArrowLeft size={18} />} onClick={() => navigate('/onboarding/preferences')}>Back</Button>
        <Button iconRight={<ArrowRight size={18} />} icon={<Sparkles size={18} />}
          onClick={() => navigate('/onboarding/generating')}>
          Generate My AI Plan
        </Button>
      </div>
      <p className="onboarding-footer"><span className="onboarding-check">✓</span> Takes less than 1 minute</p>
    </AuthLayout>
  )
}
