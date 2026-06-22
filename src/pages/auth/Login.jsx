import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Shield } from 'lucide-react'
import AuthLayout from '../../components/layout/AuthLayout'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import { Target, Volume2, BarChart3, Zap } from 'lucide-react'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const { setIsLoggedIn } = useApp()
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setIsLoggedIn(true)
    navigate('/onboarding/basic')
  }

  const features = [
    { icon: <Target size={18} />, title: 'Real-time AI Analysis', desc: 'Advanced pose detection' },
    { icon: <Volume2 size={18} />, title: 'Voice Guided Corrections', desc: 'Instant audio feedback' },
    { icon: <BarChart3 size={18} />, title: 'Rep Counting & Tracking', desc: 'Smart rep detection' },
    { icon: <Zap size={18} />, title: 'Progress Tracking', desc: 'Track. Improve. Repeat.' },
  ]

  const trustBadge = (
    <div className="login-trust">
      <div className="login-trust__avatars">
        {['#4ECDC4', '#0B2545', '#F97316', '#8B5CF6'].map((c, i) => (
          <div key={i} className="login-trust__avatar" style={{ background: c }} />
        ))}
      </div>
      <div>
        <p className="login-trust__text">Trusted by fitness enthusiasts</p>
        <p className="login-trust__rating">⭐⭐⭐⭐⭐ <strong>4.8/5</strong> from 10,000+ users</p>
      </div>
    </div>
  )

  return (
    <AuthLayout
      headline="AI-Powered Posture."
      headlineAccent="Stronger You."
      subtext="Get real-time posture feedback, personalized workouts and AI guidance to move better, train smarter and stay injury-free."
      features={features}
      featuresGrid
      trustBadge={trustBadge}
      headerRight={
        <span className="auth-layout__help">
          New here? <Link to="/onboarding/basic">Create an account</Link>
        </span>
      }
    >
      <div className="login-form">
        <h2 className="login-form__title">Welcome Back!</h2>
        <p className="login-form__subtitle">Login to continue your fitness journey</p>

        <form onSubmit={handleLogin}>
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            icon={<Mail size={18} />}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="login-form__password-wrap">
            <Input
              label="Password"
              type={showPass ? 'text' : 'password'}
              placeholder="Enter your password"
              icon={<Lock size={18} />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" className="login-form__eye" onClick={() => setShowPass(!showPass)}>
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="login-form__forgot">
            <a href="#">Forgot Password?</a>
          </div>

          <Button type="submit" fullWidth size="lg" iconRight={<ArrowRight size={18} />}>
            Log In
          </Button>
        </form>

        <div className="login-form__divider"><span>or</span></div>

        <div className="login-form__social">
          <button type="button" className="login-form__social-btn">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          <button type="button" className="login-form__social-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
            Continue with Apple
          </button>
        </div>

        <button type="button" className="login-form__guest" onClick={() => navigate('/dashboard')}>
          <User size={20} />
          <div>
            <strong>Continue as Guest</strong>
            <span>Explore PosturEasy without an account</span>
          </div>
          <ArrowRight size={18} />
        </button>

        <p className="login-form__secure">
          <Shield size={14} /> Your data is safe and secure with us
        </p>
      </div>
    </AuthLayout>
  )
}
