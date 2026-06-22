import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RefreshCw, Pencil, Trash2, Plus, Eye, Check, Sparkles } from 'lucide-react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { PlanStepper } from '../../components/ui/Stepper'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import { WEEKLY_PLAN, WARMUP, MAIN_WORKOUT, COOLDOWN } from '../../data/workoutData'
import './PlanPages.css'

export default function EditPlan() {
  const navigate = useNavigate()
  const { profile, user } = useApp()
  const [selectedDay, setSelectedDay] = useState(2)

  return (
    <DashboardLayout showStepper={<PlanStepper current={7} />}>
      <div className="plan-page plan-page--edit">
        <div className="plan-page__sidebar">
          <h1>Edit Your Plan</h1>
          <p>Customize your weekly workout schedule and exercises.</p>

          <div className="plan-summary-card">
            <div className="plan-summary-card__header">
              <strong>Plan Summary</strong>
              <Pencil size={14} />
            </div>
            <ul>
              <li>🎯 Goal: Muscle Gain + Better Posture</li>
              <li>📊 Level: {user.level}</li>
              <li>📅 Workout Days: {profile.workoutDays} Days/Week</li>
              <li>⏱️ Session: {profile.workoutDuration} mins</li>
              <li>🏠 Equipment: Home + Gym</li>
              <li>💪 Focus: Strength, Posture, Mobility</li>
            </ul>
          </div>

          <div className="plan-adjustments">
            <strong>Quick Adjustments</strong>
            {['Workout Days', 'Session Duration', 'Intensity Level', 'Rest Day (Sunday)'].map((item) => (
              <button key={item} type="button" className="plan-adjustment-row">
                <span>{item}</span>
                <span>→</span>
              </button>
            ))}
          </div>

          <div className="plan-ai-banner">
            <Sparkles size={16} />
            Your AI plan will update automatically based on the changes you make.
          </div>
        </div>

        <div className="plan-page__main">
          <div className="plan-week-header">
            <div>
              <h2>Customize Your Weekly Plan</h2>
            </div>
            <Button variant="ghost" size="sm" icon={<RefreshCw size={14} />}>Reset to AI Plan</Button>
          </div>

          <div className="plan-week-grid">
            {WEEKLY_PLAN.map((day, i) => (
              <button key={day.day} type="button"
                className={`plan-day-card ${selectedDay === i ? 'active' : ''} ${day.type === 'rest' ? 'rest' : ''}`}
                onClick={() => setSelectedDay(i)}>
                <span className="plan-day-card__edit">✏️</span>
                <span className="plan-day-card__day">{day.day}</span>
                <span className="plan-day-card__emoji">{day.emoji}</span>
                <strong>{day.focus}</strong>
                <span>{day.duration}</span>
              </button>
            ))}
          </div>

          <div className="edit-workout-header">
            <h3>Edit Workout – Wednesday (Leg Day)</h3>
            <span className="edit-duration-badge">Total Duration: 45 mins</span>
            <Button variant="ghost" size="sm">Replace All Exercises</Button>
          </div>

          <div className="plan-detail-grid">
            <div className="plan-detail-section plan-detail-section--editable">
              <h3>Warm-up <span>5–7 mins</span></h3>
              {WARMUP.map((ex) => (
                <div key={ex.name} className="edit-exercise-row">
                  <span>{ex.name}</span>
                  <span>{ex.duration}</span>
                  <button type="button"><Trash2 size={14} /></button>
                </div>
              ))}
              <button type="button" className="edit-add-btn"><Plus size={14} /> Add Exercise</button>
            </div>

            <div className="plan-detail-section plan-detail-section--editable plan-detail-section--main">
              <h3>Main Workout <span>30–35 mins</span></h3>
              <div className="edit-table-header">
                <span>Exercise</span><span>Sets</span><span>Reps</span><span>Rest</span><span>AI</span><span></span>
              </div>
              {MAIN_WORKOUT.map((ex) => (
                <div key={ex.name} className="edit-exercise-row edit-exercise-row--main">
                  <span>{ex.name}</span>
                  <input type="number" defaultValue={ex.sets} />
                  <input type="text" defaultValue={ex.reps} />
                  <span>{ex.rest}</span>
                  <span className={`ai-badge ai-badge--${ex.ai}`}>{ex.ai === 'live' ? '● Live' : '◷ Soon'}</span>
                  <button type="button"><Trash2 size={14} /></button>
                </div>
              ))}
              <button type="button" className="edit-add-btn"><Plus size={14} /> Add Exercise</button>
            </div>

            <div className="plan-detail-section plan-detail-section--editable">
              <h3>Cooldown <span>5–8 mins</span></h3>
              {COOLDOWN.map((ex) => (
                <div key={ex.name} className="edit-exercise-row">
                  <span>{ex.name}</span>
                  <span>{ex.duration}</span>
                  <button type="button"><Trash2 size={14} /></button>
                </div>
              ))}
              <button type="button" className="edit-add-btn"><Plus size={14} /> Add Stretch</button>
            </div>
          </div>

          <div className="edit-actions">
            <Button variant="ghost" onClick={() => navigate('/plan/review')}>Cancel</Button>
            <Button variant="outline" icon={<Eye size={16} />}>Preview Updated Plan</Button>
            <Button variant="navy" icon={<Check size={16} />} onClick={() => navigate('/dashboard')}>
              Save Changes & Update Plan
            </Button>
          </div>
          <p className="plan-footer-note"><Lock size={12} /> Changes will update your plan instantly</p>
        </div>
      </div>
    </DashboardLayout>
  )
}

function Lock({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
}
