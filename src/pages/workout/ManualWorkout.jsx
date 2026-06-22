import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Search, SlidersHorizontal, Plus, Star, ArrowRight, Trash2, Flame, Bell, ChevronDown, Sparkles } from 'lucide-react'
import Logo from '../../components/ui/Logo'
import Button from '../../components/ui/Button'
import { useApp } from '../../context/AppContext'
import { BODY_PARTS, EXERCISES } from '../../data/workoutData'
import './ManualWorkout.css'

const FILTERS = ['All Exercises', 'Barbell', 'Dumbbell', 'Machine', 'Bodyweight', 'Resistance Band', 'Cable', 'More']

export default function ManualWorkout() {
  const navigate = useNavigate()
  const { user } = useApp()
  const [bodyPart, setBodyPart] = useState('chest')
  const [selected, setSelected] = useState([1])
  const [filter, setFilter] = useState('All Exercises')

  const toggleExercise = (id) => {
    setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  }

  return (
    <div className="manual-workout">
      <header className="manual-header">
        <div className="manual-header__left">
          <Logo size="sm" />
          <button type="button" className="manual-back" onClick={() => navigate('/dashboard')}>
            <ChevronLeft size={20} />
          </button>
          <div>
            <strong>Manual Workout</strong>
            <span>Build your own workout</span>
          </div>
        </div>
        <div className="manual-header__right">
          <span className="manual-streak"><Flame size={16} /> {user.streak} Day Streak</span>
          <button type="button" className="manual-notif"><Bell size={18} /><span /></button>
          <button type="button" className="manual-user">
            <div>{user.name.charAt(0)}</div>
            <span>{user.name}<small>Level 2</small></span>
            <ChevronDown size={14} />
          </button>
        </div>
      </header>

      <div className="manual-steps">
        <span className="active">1 Select Body Part</span>
        <span className="active">2 Choose Exercise</span>
        <span>3 Configure & Start</span>
      </div>

      <div className="manual-body">
        <aside className="manual-sidebar">
          <h3>STEP 1 <span>Select Body Part</span></h3>
          <p>Choose the muscle group you want to train</p>
          <div className="body-part-list">
            {BODY_PARTS.map((bp) => (
              <button key={bp.id} type="button"
                className={`body-part-btn ${bodyPart === bp.id ? 'active' : ''}`}
                onClick={() => setBodyPart(bp.id)}>
                <span>{bp.icon}</span> {bp.label}
              </button>
            ))}
          </div>
          <div className="anatomy-model">
            <div className="anatomy-figure">🧍</div>
            <div className={`anatomy-highlight anatomy-highlight--${bodyPart}`} />
          </div>
          <div className="about-muscle">
            <strong>About {BODY_PARTS.find((b) => b.id === bodyPart)?.label}</strong>
            <p>The {bodyPart} muscles are essential for upper body strength and stability during compound movements.</p>
          </div>
        </aside>

        <main className="manual-main">
          <h3>STEP 2 <span>Choose Exercise</span></h3>
          <p>Select exercises to add to your workout</p>

          <div className="manual-search">
            <div className="search-input">
              <Search size={18} />
              <input type="text" placeholder="Search exercises..." />
            </div>
            <button type="button" className="filter-btn"><SlidersHorizontal size={16} /> Filters</button>
          </div>

          <div className="filter-chips">
            {FILTERS.map((f) => (
              <button key={f} type="button"
                className={`filter-chip ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>

          <div className="exercise-grid">
            {EXERCISES.map((ex) => (
              <button key={ex.id} type="button"
                className={`exercise-card ${selected.includes(ex.id) ? 'selected' : ''}`}
                onClick={() => toggleExercise(ex.id)}>
                <span className="exercise-card__add">{selected.includes(ex.id) ? '✓' : <Plus size={16} />}</span>
                <div className="exercise-card__img">{ex.image}</div>
                <strong>{ex.name}</strong>
                <span>{ex.equipment}</span>
                <span className={`difficulty difficulty--${ex.difficulty.toLowerCase()}`}>{ex.difficulty}</span>
              </button>
            ))}
          </div>

          <div className="ai-coach-banner">
            <Sparkles size={18} />
            <span>Not sure which exercise to choose? Try our AI Coach for personalized recommendations.</span>
            <Button variant="outline" size="sm">Ask AI Coach</Button>
          </div>
        </main>
      </div>

      <footer className="manual-footer">
        <div className="manual-footer__left">
          <h3>STEP 3 <span>Selected Workout Preview</span></h3>
          <button type="button" className="clear-all">Clear All</button>
        </div>

        <div className="selected-exercises">
          {selected.map((id) => {
            const ex = EXERCISES.find((e) => e.id === id)
            return ex ? (
              <div key={id} className="selected-exercise">
                <span>{ex.image}</span>
                <div>
                  <strong>{ex.name}</strong>
                  <span>{ex.difficulty} · 3 Sets · 10-12 Reps</span>
                </div>
                <button type="button" onClick={() => toggleExercise(id)}><Trash2 size={14} /></button>
              </div>
            ) : null
          })}
        </div>

        <div className="workout-stats-row">
          {[
            { icon: '💪', label: 'Target Muscle', value: 'Chest' },
            { icon: '🏋️', label: 'Equipment', value: 'Barbell' },
            { icon: '⏱️', label: 'Est. Duration', value: '20-25 mins' },
            { icon: '📊', label: 'Difficulty', value: 'Intermediate' },
          ].map((s) => (
            <div key={s.label} className="workout-stat">
              <span>{s.icon}</span>
              <div>
                <small>{s.label}</small>
                <strong>{s.value}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="manual-footer__actions">
          <Button iconRight={<ArrowRight size={18} />} onClick={() => navigate('/workout/live')}>
            Continue to Configure
          </Button>
          <Button variant="outline" icon={<Star size={16} />}>Save as Favorite</Button>
        </div>
      </footer>
    </div>
  )
}
