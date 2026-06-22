import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Check, AlertTriangle, Info, Volume2, Square, Pause, Play,
  Dumbbell, User, Flame, Heart, Maximize, SkipForward, Sparkles,
  ArrowLeft, Flame as FlameIcon,
} from 'lucide-react'
import Logo from '../../components/ui/Logo'
import heroImg from '../../assets/hero.png'
import './LiveWorkout.css'

const GUIDANCE = [
  { type: 'success', icon: <Check size={16} />, title: 'Great depth! 💪', desc: 'Knees aligned well' },
  { type: 'warning', icon: <AlertTriangle size={16} />, title: 'Keep your chest up', desc: 'Try to keep your back more straight' },
  { type: 'info', icon: <Info size={16} />, title: 'Go a bit lower', desc: 'Aim for thighs parallel to the floor' },
]

export default function LiveWorkout() {
  const navigate = useNavigate()
  const [view, setView] = useState('side')
  const [recording] = useState(true)

  return (
    <div className="live-workout">
      <header className="live-workout__header">
        <Logo size="sm" />
        <div className="live-workout__status">
          <span className="live-dot" /> Live Workout
          <span className="live-timer">00:12:45</span>
        </div>
        <div className="live-workout__header-right">
          <span className="live-streak"><FlameIcon size={16} /> 7 Day Streak</span>
          <button type="button" className="live-end-btn" onClick={() => navigate('/dashboard')}>
            End Workout
          </button>
        </div>
      </header>

      <div className="live-workout__body">
        <aside className="live-sidebar">
          <h3>SESSION PROGRESS</h3>
          <div className="live-exercise done">
            <div className="live-exercise__thumb">🏃</div>
            <div>
              <strong>Bodyweight Warm Up</strong>
              <span>5 mins · Completed</span>
            </div>
            <Check size={16} className="live-exercise__check" />
          </div>
          <div className="live-exercise current">
            <div className="live-exercise__thumb">🏋️</div>
            <div>
              <strong>Squats</strong>
              <span>Set 2 of 3 · 10/15 reps</span>
            </div>
            <Play size={14} className="live-exercise__play" />
          </div>
          {['Lunges', 'Leg Press', 'Calf Raises'].map((ex) => (
            <div key={ex} className="live-exercise upcoming">
              <div className="live-exercise__thumb">💪</div>
              <div>
                <strong>{ex}</strong>
                <span>Upcoming</span>
              </div>
            </div>
          ))}
          <div className="live-sidebar__progress">
            <div className="live-sidebar__bar"><div style={{ width: '40%' }} /></div>
            <span>2 of 5 exercises</span>
          </div>
        </aside>

        <main className="live-main">
          <div className="live-exercise-title">
            <span>Exercise 2 of 5</span>
            <h2>Squats</h2>
          </div>

          <div className="live-video-area">
            <img src={heroImg} alt="Workout" className="live-video-bg" />
            <div className="live-skeleton-overlay" />

            <div className="live-guidance">
              <h4><Sparkles size={16} /> AI Guidance</h4>
              {GUIDANCE.map((g, i) => (
                <div key={i} className={`live-guidance__item live-guidance__item--${g.type}`}>
                  {g.icon}
                  <div>
                    <strong>{g.title}</strong>
                    <p>{g.desc}</p>
                  </div>
                </div>
              ))}
              <p className="live-guidance__motivate">Keep going! 💪</p>
            </div>

            <div className="live-form-score">
              <div className="live-form-score__header">
                <span>Form Score</span>
                <Info size={14} />
              </div>
              <strong>85 <span>/ 100</span></strong>
              <div className="live-form-score__bar"><div style={{ width: '85%' }} /></div>
              <span className="live-form-score__status"><Check size={14} /> Good Form</span>
            </div>

            <div className="live-view-toggle">
              <button type="button" className={view === 'front' ? 'active' : ''} onClick={() => setView('front')}>Front View</button>
              <button type="button" className={view === 'side' ? 'active' : ''} onClick={() => setView('side')}>Side View</button>
              <div className="live-3d-model">🧍</div>
            </div>

            <div className="live-controls">
              <button type="button"><Volume2 size={20} /></button>
              <button type="button" className="live-record-btn">
                <Square size={16} fill="white" />
              </button>
              <div className="live-recording">
                <span>00:00:25</span>
                {recording && <em>Recording...</em>}
              </div>
              <button type="button"><Pause size={20} /></button>
            </div>
          </div>
        </main>

        <aside className="live-stats">
          {[
            { icon: <Dumbbell size={18} />, label: 'Reps', value: '10 / 15' },
            { icon: <User size={18} />, label: 'Set', value: '2 / 3' },
            { icon: <Flame size={18} />, label: 'Calories', value: '32 kcal', color: '#F97316' },
            { icon: <Heart size={18} />, label: 'Heart Rate', value: '128 bpm', color: '#EF4444' },
          ].map((stat) => (
            <div key={stat.label} className="live-stat-card">
              <span style={{ color: stat.color || 'var(--teal)' }}>{stat.icon}</span>
              <div>
                <small>{stat.label}</small>
                <strong>{stat.value}</strong>
              </div>
            </div>
          ))}

          <div className="live-stat-actions">
            <button type="button"><Play size={14} /> How to Do</button>
            <button type="button"><Maximize size={14} /> Full Screen</button>
          </div>

          <div className="live-ai-chat">
            <div className="live-ai-chat__header">
              <Bot size={16} /> AI Coach Chat
              <span className="premium-badge">Premium 🔒</span>
            </div>
            <div className="live-ai-chat__messages">
              <div className="msg user">Why is my lower back rounding during squats?</div>
              <div className="msg ai">Your lower back may round due to limited hip mobility. Try widening your stance slightly and focus on pushing your hips back first...</div>
            </div>
            <button type="button" className="upgrade-btn">👑 Upgrade to Premium</button>
          </div>
        </aside>
      </div>

      <footer className="live-footer">
        <div className="live-footer__next">
          <span>Up Next</span>
          <div className="live-footer__next-card">
            <span>🏃</span>
            <div>
              <strong>Lunges</strong>
              <span>3 Sets × 12 Reps (Each Leg)</span>
            </div>
          </div>
        </div>
        <div className="live-footer__rest">
          <span>Rest Timer</span>
          <strong>00:45</strong>
          <button type="button"><SkipForward size={14} /> Skip Rest</button>
        </div>
        <div className="live-footer__tip">
          <Sparkles size={14} /> TIP: Keep your feet shoulder-width apart and push your hips back while squatting.
        </div>
      </footer>
    </div>
  )
}

function Bot({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4" />
      <line x1="8" y1="16" x2="8" y2="16" />
      <line x1="16" y1="16" x2="16" y2="16" />
    </svg>
  )
}
