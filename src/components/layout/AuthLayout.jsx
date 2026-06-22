import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import heroImg from '../../assets/hero.png'
import './AuthLayout.css'

export default function AuthLayout({
  children,
  headline,
  headlineAccent,
  subtext,
  features = [],
  featuresGrid = false,
  trustBadge,
  headerRight,
  showBack,
  backTo = '/onboarding/basic',
}) {
  return (
    <div className="auth-layout">
      <header className="auth-layout__header">
        <Link to="/"><Logo /></Link>
        <div className="auth-layout__header-right">
          {showBack && (
            <>
              <Link to={backTo} className="auth-layout__back">← Back</Link>
              <span className="auth-layout__divider">|</span>
            </>
          )}
          {headerRight || (
            <span className="auth-layout__help">
              Need help? <a href="#">Contact Support</a>
            </span>
          )}
        </div>
      </header>

      <div className="auth-layout__body">
        <div className="auth-layout__left">
          <h1 className="auth-layout__headline">
            {headline}
            {headlineAccent && <span className="auth-layout__accent"> {headlineAccent}</span>}
          </h1>
          {subtext && <p className="auth-layout__subtext">{subtext}</p>}

          {features.length > 0 && (
            <ul className={`auth-layout__features ${featuresGrid ? 'auth-layout__features--grid' : ''}`}>
              {features.map((f, i) => (
                <li key={i} className="auth-layout__feature">
                  <div className="auth-layout__feature-icon">{f.icon}</div>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="auth-layout__hero-wrap">
            <img src={heroImg} alt="AI posture tracking" className="auth-layout__hero" />
          </div>

          {trustBadge && (
            <div className="auth-layout__trust">{trustBadge}</div>
          )}
        </div>

        <div className="auth-layout__right">
          <div className="auth-layout__card">{children}</div>
        </div>
      </div>
    </div>
  )
}
