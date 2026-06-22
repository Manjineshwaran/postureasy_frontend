import { useNavigate } from 'react-router-dom'
import { User, Calendar, Ruler, Scale, ArrowRight, Target, BarChart3, Shield, Lock } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Stepper from '../../components/ui/Stepper'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import './Onboarding.css'

export default function BasicProfile() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()

  const features = [
    { icon: <Target size={18} />, title: 'Personalized for you', desc: 'Plans tailored to your body, goals and lifestyle' },
    { icon: <BarChart3 size={18} />, title: 'Smarter Progress', desc: 'AI tracks your performance and helps you improve' },
    { icon: <Shield size={18} />, title: 'Safe & Effective', desc: 'We consider your body and limitations' },
  ]

  return (
    <AuthLayout
      headline="Let's build your"
      headlineAccent="personalized AI plan"
      subtext="Help us know you better so we can create the perfect workout and posture plan just for you."
      features={features}
      trustBadge={
        <div className="onboarding-trust">
          <Lock size={16} /> Your data is <strong>safe and secure</strong> with us
        </div>
      }
    >
      <Stepper current={1} />
      <p className="onboarding-step">Step 1 of 4</p>
      <h2 className="onboarding-title">Let's start with your basic details</h2>
      <p className="onboarding-subtitle">This helps us personalize your experience</p>

      <div className="onboarding-form">
        <div className="onboarding-grid">
          <Input label="Full Name" placeholder="Enter your full name" icon={<User size={18} />}
            value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} />
          <Input label="Age" placeholder="Enter your age" icon={<Calendar size={18} />}
            value={profile.age} onChange={(e) => updateProfile({ age: e.target.value })} />
        </div>

        <div className="onboarding-field">
          <label className="input-group__label">Gender</label>
          <div className="gender-select">
            {['male', 'female', 'other'].map((g) => (
              <button key={g} type="button"
                className={`gender-select__btn ${profile.gender === g ? 'active' : ''}`}
                onClick={() => updateProfile({ gender: g })}>
                <User size={20} />
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="onboarding-grid">
          <div className="onboarding-field">
            <label className="input-group__label">Height</label>
            <div className="input-with-unit">
              <Input placeholder="170" icon={<Ruler size={18} />}
                value={profile.height} onChange={(e) => updateProfile({ height: e.target.value })} />
              <select value={profile.heightUnit} onChange={(e) => updateProfile({ heightUnit: e.target.value })}>
                <option value="cm">cm</option>
                <option value="ft">ft</option>
              </select>
            </div>
          </div>
          <div className="onboarding-field">
            <label className="input-group__label">Weight</label>
            <div className="input-with-unit">
              <Input placeholder="70" icon={<Scale size={18} />}
                value={profile.weight} onChange={(e) => updateProfile({ weight: e.target.value })} />
              <select value={profile.weightUnit} onChange={(e) => updateProfile({ weightUnit: e.target.value })}>
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>
        </div>

        <div className="onboarding-field">
          <label className="input-group__label">Body Type (Optional)</label>
          <select className="onboarding-select" value={profile.bodyType}
            onChange={(e) => updateProfile({ bodyType: e.target.value })}>
            <option value="">Select body type</option>
            <option value="ectomorph">Ectomorph</option>
            <option value="mesomorph">Mesomorph</option>
            <option value="endomorph">Endomorph</option>
          </select>
        </div>

        <Button fullWidth size="lg" iconRight={<ArrowRight size={18} />}
          onClick={() => navigate('/onboarding/goals')}>
          Continue
        </Button>
        <p className="onboarding-footer"><span className="onboarding-check">✓</span> Takes less than 1 minute</p>
      </div>
    </AuthLayout>
  )
}
