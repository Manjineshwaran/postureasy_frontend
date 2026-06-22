import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Lock, RefreshCw, Pencil, ArrowRight, TrendingUp } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { PlanStepper } from '../../components/ui/Stepper'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import { WEEKLY_PLAN, WARMUP, MAIN_WORKOUT, COOLDOWN } from '../../data/workoutData'
import './PlanPages.css'

export default function ReviewPlan() {
  const navigate = useNavigate()
  const { profile, user } = useApp()
  const [selectedDay, setSelectedDay] = useState(2)

  return (
    <DashboardLayout showStepper={<PlanStepper current={6} />}>
      <div className="plan-page">
        <div className="plan-page__sidebar">
          <h1>Your AI Plan is Ready! 🎉</h1>
          <p>Review your personalized plan before you start your fitness journey.</p>

          <div className="plan-user-card">
            <div className="plan-user-card__avatar">{user.name.charAt(0)}</div>
            <div>
              <strong>{user.name}</strong>
              <span className="plan-user-card__badge">{user.level}</span>
            </div>
            <ul className="plan-user-card__details">
              <li>🎯 Primary Goal: Muscle Gain + Better Posture</li>
              <li>📅 Workout Days: {profile.workoutDays} Days / Week</li>
              <li>⏱️ Session Duration: {profile.workoutDuration} mins / Session</li>
              <li>🏠 Equipment: Home + Gym</li>
              <li>💪 Focus Areas: Strength + Posture + Mobility</li>
            </ul>
          </div>

          <div className="plan-progress-card">
            <TrendingUp size={18} />
            <div>
              <strong>Expected Progress</strong>
              <p>Week 2: Improved mobility &amp; energy</p>
              <p>Week 4: Better posture &amp; strength</p>
              <p>Week 8: Visible strength gain</p>
            </div>
          </div>

          <p className="plan-secure"><Lock size={14} /> Your health data is encrypted and secure</p>
        </div>

        <div className="plan-page__main">
          <div className="plan-week-header">
            <div>
              <h2><Calendar size={20} /> Your Weekly Plan</h2>
              <p>Click on any day to see detailed workout plan</p>
            </div>
            <Button variant="ghost" size="sm">View Full Week</Button>
          </div>

          <div className="plan-week-grid">
            {WEEKLY_PLAN.map((day, i) => (
              <button key={day.day} type="button"
                className={`plan-day-card ${selectedDay === i ? 'active' : ''} ${day.type === 'rest' ? 'rest' : ''}`}
                onClick={() => setSelectedDay(i)}>
                <span className="plan-day-card__day">{day.day}</span>
                <span className="plan-day-card__emoji">{day.emoji}</span>
                <strong>{day.focus}</strong>
                <span>{day.duration}</span>
              </button>
            ))}
          </div>

          <div className="plan-detail-grid">
            <div className="plan-detail-section">
              <h3>Warm-up <span>5–7 mins</span></h3>
              <table>
                <tbody>
                  {WARMUP.map((ex) => (
                    <tr key={ex.name}><td>{ex.name}</td><td>{ex.duration}</td></tr>
                  ))}
                </tbody>
              </table>
              <button type="button" className="plan-guided-btn">Guided Later</button>
            </div>

            <div className="plan-detail-section plan-detail-section--main">
              <h3>Main Workout <span>30–35 mins</span></h3>
              <table>
                <thead>
                  <tr><th>Exercise</th><th>Sets</th><th>Reps</th><th>AI Support</th></tr>
                </thead>
                <tbody>
                  {MAIN_WORKOUT.map((ex) => (
                    <tr key={ex.name}>
                      <td>{ex.name}</td>
                      <td>{ex.sets}</td>
                      <td>{ex.reps}</td>
                      <td>
                        <span className={`ai-badge ai-badge--${ex.ai}`}>
                          {ex.ai === 'live' ? '● Live' : '◷ Soon'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="plan-ai-note">AI will guide your form, count reps and track progress</p>
            </div>

            <div className="plan-detail-section">
              <h3>Cooldown <span>5–8 mins</span></h3>
              <table>
                <tbody>
                  {COOLDOWN.map((ex) => (
                    <tr key={ex.name}><td>{ex.name}</td><td>{ex.duration}</td></tr>
                  ))}
                </tbody>
              </table>
              <button type="button" className="plan-guided-btn">Guided Later</button>
            </div>
          </div>

          <div className="plan-actions">
            <Button variant="ghost" icon={<RefreshCw size={16} />}>Regenerate Plan</Button>
            <Button variant="outline" icon={<Pencil size={16} />} onClick={() => navigate('/plan/edit')}>
              Edit Plan
            </Button>
            <Button iconRight={<ArrowRight size={18} />} onClick={() => navigate('/dashboard')}>
              Accept & Start My Plan
            </Button>
          </div>
          <p className="plan-footer-note"><span className="onboarding-check">✓</span> You can change anything anytime later</p>
        </div>
      </div>
    </DashboardLayout>
  )
}
