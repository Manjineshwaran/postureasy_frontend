import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Calendar, Play, History, TrendingUp, Scan, Bot, Bell, Trophy, Settings, Flame, ChevronDown } from 'lucide-react'
import Logo from '../ui/Logo'
import { useApp } from '../../context/AppContext'
import './DashboardLayout.css'

const NAV_ITEMS = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/plan/review', icon: Calendar, label: 'My Plan' },
  { path: '/workout/live', icon: Play, label: 'Start Workout', badge: 'New' },
  { path: '/workout/history', icon: History, label: 'Workout History' },
  { path: '/progress', icon: TrendingUp, label: 'Progress' },
  { path: '/posture', icon: Scan, label: 'Posture Analysis' },
  { path: '/ai-coach', icon: Bot, label: 'AI Coach' },
  { path: '/reminders', icon: Bell, label: 'Reminders' },
  { path: '/achievements', icon: Trophy, label: 'Achievements' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function DashboardLayout({ children, showStepper, stepperCurrent }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useApp()

  return (
    <div className="dash-layout">
      <aside className="dash-sidebar">
        <Link to="/dashboard"><Logo size="sm" /></Link>

        <div className="dash-profile-card">
          <div className="dash-profile-card__avatar">{user.name.charAt(0)}</div>
          <div>
            <strong>{user.name}</strong>
            <span className="dash-profile-card__level">{user.level}</span>
          </div>
          <div className="dash-profile-card__xp">
            <div className="dash-profile-card__xp-bar">
              <div style={{ width: '62%' }} />
            </div>
            <span>Level 2 · {user.xp} XP</span>
          </div>
        </div>

        <nav className="dash-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = location.pathname === item.path
            return (
              <Link key={item.path} to={item.path}
                className={`dash-nav__item ${active ? 'active' : ''}`}>
                <Icon size={18} />
                <span>{item.label}</span>
                {item.badge && <span className="dash-nav__badge">{item.badge}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="dash-app-promo">
          <p>Track better with PosturEasy App</p>
          <span>Real-time posture correction and voice guidance.</span>
          <button type="button">⬇ Download App</button>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-header">
          {showStepper ? (
            <div className="dash-header__stepper">{showStepper}</div>
          ) : (
            <div />
          )}
          <div className="dash-header__actions">
            <div className="dash-streak">
              <Flame size={18} /> {user.streak} Day Streak
            </div>
            <button type="button" className="dash-notif">
              <Bell size={20} />
              <span className="dash-notif__dot" />
            </button>
            <button type="button" className="dash-user-menu" onClick={() => navigate('/settings')}>
              <div className="dash-user-menu__avatar">{user.name.charAt(0)}</div>
              <div>
                <strong>{user.name}</strong>
                <span>Level 2</span>
              </div>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
