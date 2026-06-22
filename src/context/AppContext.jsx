import { createContext, useContext, useState } from 'react'

const defaultProfile = {
  name: 'Arpit Sharma',
  age: '',
  gender: 'male',
  height: '',
  heightUnit: 'cm',
  weight: '',
  weightUnit: 'kg',
  bodyType: '',
  goals: ['muscle-gain'],
  workoutDays: '5',
  workoutDuration: '45',
  location: 'home',
  equipment: 'none',
  injuries: [],
  noPain: true,
  otherNotes: '',
  aiPreferences: {
    autoAdjust: true,
    substitutions: true,
    voiceCoaching: true,
  },
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState({ name: 'Arpit Sharma', level: 'Beginner-Intermediate', xp: 1250, streak: 7 })
  const [profile, setProfile] = useState(defaultProfile)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const updateProfile = (updates) => setProfile((p) => ({ ...p, ...updates }))

  return (
    <AppContext.Provider value={{ user, setUser, profile, updateProfile, isLoggedIn, setIsLoggedIn }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
