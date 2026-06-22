import { useNavigate } from 'react-router-dom'
import { Play, Eye, Flame, Bot, Scan, Bell, Plus, ChevronRight } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import heroImg from '../../assets/hero.png'
import './Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useApp()

  const upcoming = [
    { day: 'Thu', date: '23 May', focus: 'Core + Mobility', duration: '40 mins', emoji: '🧘' },
    { day: 'Fri', date: '24 May', focus: 'Shoulders', duration: '45 mins', emoji: '🤸' },
    { day: 'Sat', date: '25 May', focus: 'Full Body / Cardio', duration: '45 mins', emoji: '⚡' },
    { day: 'Sun', date: '26 May', focus: 'Rest Day', duration: 'Active Recovery', emoji: '😌', rest: true },
  ]

  const quickActions = [
    { icon: Play, label: 'Start Workout', color: '#00A9A5', path: '/workout/live' },
    { icon: Scan, label: 'Posture Analysis', color: '#8B5CF6', path: '/posture' },
    { icon: Bot, label: 'AI Coach', color: '#0B2545', path: '/ai-coach' },
    { icon: Bell, label: 'Reminders', color: '#F97316', path: '/reminders' },
    { icon: Plus, label: 'Log Workout', color: '#22C55E', path: '/workout/manual' },
  ]

  const achievements = [
    { icon: '🔥', label: '7 Day Streak', unlocked: true },
    { icon: '🔥', label: '2500 Calories', unlocked: true },
    { icon: '💪', label: '10 Workouts', unlocked: true },
    { icon: '🏆', label: 'Perfect Form', unlocked: false },
    { icon: '⭐', label: '30 Day Streak', unlocked: false },
  ]

  return (
    <DashboardLayout>
      <div className="dashboard">
        <div className="dashboard__greeting">
          <div>
            <h1>Good morning, {user.name.split(' ')[0]}! 👋</h1>
            <p>Stay consistent today. Your future self is counting on you.</p>
          </div>
        </div>

        <div className="dashboard__grid">
          <div className="dashboard__left">
            <div className="today-plan">
              <div className="today-plan__header">
                <div>
                  <h2>Today's Plan</h2>
                  <span>Wednesday, 22 May</span>
                </div>
                <Button variant="ghost" size="sm">View Full Week</Button>
              </div>

              <div className="today-plan__card">
                <img src={heroImg} alt="Leg day" className="today-plan__img" />
                <div className="today-plan__content">
                  <h3>Leg Day <span className="today-plan__duration">45 mins</span></h3>
                  <div className="today-plan__phases">
                    {[
                      { label: 'Warm-up', time: '5–7 mins', sub: 'Get your body ready' },
                      { label: 'Main Workout', time: '30–35 mins', sub: 'Strengthen & build' },
                      { label: 'Cooldown / Stretching', time: '5–8 mins', sub: 'Improve flexibility & recover' },
                    ].map((p) => (
                      <button key={p.label} type="button" className="today-plan__phase">
                        <div>
                          <span className="today-plan__phase-label">{p.label}</span>
                          <span className="today-plan__phase-time">{p.time}</span>
                          <span className="today-plan__phase-sub">{p.sub}</span>
                        </div>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                  <div className="today-plan__actions">
                    <Button icon={<Play size={18} />} onClick={() => navigate('/workout/live')}>
                      Start Today's Plan
                    </Button>
                    <Button variant="outline" icon={<Eye size={18} />}>Session Preview</Button>
                  </div>
                </div>
              </div>

              <div className="independent-banner">
                <div>
                  <strong>Start Workout Independently</strong>
                  <p>Choose body part, type or target and start a workout anytime.</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/workout/manual')}>
                  Start Your Own Workout →
                </Button>
              </div>
            </div>

            <div className="upcoming-section">
              <h2>Upcoming This Week</h2>
              <div className="upcoming-grid">
                {upcoming.map((d) => (
                  <div key={d.day} className={`upcoming-card ${d.rest ? 'upcoming-card--rest' : ''}`}>
                    <span className="upcoming-card__day">{d.day}</span>
                    <span className="upcoming-card__date">{d.date}</span>
                    <span className="upcoming-card__emoji">{d.emoji}</span>
                    <span className="upcoming-card__focus">{d.focus}</span>
                    <span className="upcoming-card__duration">{d.duration}</span>
                  </div>
                ))}
              </div>
              <div className="ai-tip-banner">
                <Bot size={20} />
                <div>
                  <strong>AI Coach Tip</strong>
                  <p>Great job staying active! Focus on controlled movements during squats today.</p>
                </div>
                <Button variant="outline" size="sm">Chat with AI Coach</Button>
              </div>
            </div>
          </div>

          <div className="dashboard__right">
            <div className="progress-card">
              <h2>Your Progress</h2>
              {[
                { label: 'Workouts Completed', current: 12, total: 20, pct: 60, color: '#3B82F6' },
                { label: 'Calories Burned', current: '2,350', total: '4,000 kcal', pct: 59, color: '#F97316' },
                { label: 'Active Minutes', current: 260, total: '300 mins', pct: 87, color: '#22C55E' },
              ].map((stat) => (
                <div key={stat.label} className="progress-stat">
                  <div className="progress-stat__header">
                    <span>{stat.label}</span>
                    <span>{stat.current} / {stat.total}</span>
                  </div>
                  <div className="progress-stat__bar">
                    <div style={{ width: `${stat.pct}%`, background: stat.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="posture-card">
              <h2>Posture Score</h2>
              <div className="posture-card__content">
                <div className="posture-gauge">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="url(#gaugeGrad)" strokeWidth="10"
                      strokeDasharray={`${78 * 3.14} 314`} strokeLinecap="round"
                      transform="rotate(-90 60 60)" />
                    <defs>
                      <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#00A9A5" />
                        <stop offset="100%" stopColor="#0B2545" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="posture-gauge__text">
                    <strong>78</strong>
                    <span>/ 100</span>
                    <em>Good</em>
                  </div>
                </div>
                <div className="posture-chart">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                    <div key={i} className="posture-chart__bar" style={{ height: `${40 + i * 8}%` }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="quick-actions-card">
              <h2>Quick Actions</h2>
              <div className="quick-actions-grid">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <button key={action.label} type="button" className="quick-action-btn"
                      onClick={() => navigate(action.path)}>
                      <div style={{ background: `${action.color}15`, color: action.color }}>
                        <Icon size={22} />
                      </div>
                      <span>{action.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="achievements-card">
              <h2>Achievements</h2>
              <div className="achievements-row">
                {achievements.map((a) => (
                  <div key={a.label} className={`achievement-badge ${a.unlocked ? '' : 'locked'}`}>
                    <span>{a.icon}</span>
                    <small>{a.label}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
