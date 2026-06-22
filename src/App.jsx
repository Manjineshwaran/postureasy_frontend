import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Login from './pages/auth/Login'
import BasicProfile from './pages/onboarding/BasicProfile'
import Goals from './pages/onboarding/Goals'
import Preferences from './pages/onboarding/Preferences'
import HealthAI from './pages/onboarding/HealthAI'
import GeneratingPlan from './pages/onboarding/GeneratingPlan'
import ReviewPlan from './pages/plan/ReviewPlan'
import EditPlan from './pages/plan/EditPlan'
import Dashboard from './pages/dashboard/Dashboard'
import LiveWorkout from './pages/workout/LiveWorkout'
import ManualWorkout from './pages/workout/ManualWorkout'
import PlaceholderPage from './pages/PlaceholderPage'

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/onboarding/basic" element={<BasicProfile />} />
        <Route path="/onboarding/goals" element={<Goals />} />
        <Route path="/onboarding/preferences" element={<Preferences />} />
        <Route path="/onboarding/health" element={<HealthAI />} />
        <Route path="/onboarding/generating" element={<GeneratingPlan />} />
        <Route path="/plan/review" element={<ReviewPlan />} />
        <Route path="/plan/edit" element={<EditPlan />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workout/live" element={<LiveWorkout />} />
        <Route path="/workout/manual" element={<ManualWorkout />} />
        <Route path="/workout/history" element={<PlaceholderPage title="Workout History" />} />
        <Route path="/progress" element={<PlaceholderPage title="Progress" />} />
        <Route path="/posture" element={<PlaceholderPage title="Posture Analysis" />} />
        <Route path="/ai-coach" element={<PlaceholderPage title="AI Coach" />} />
        <Route path="/reminders" element={<PlaceholderPage title="Reminders" />} />
        <Route path="/achievements" element={<PlaceholderPage title="Achievements" />} />
        <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  )
}
