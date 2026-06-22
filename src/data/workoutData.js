export const WEEKLY_PLAN = [
  { day: 'Mon', focus: 'Chest + Triceps', duration: '45 mins', emoji: '💪', type: 'workout' },
  { day: 'Tue', focus: 'Back + Biceps', duration: '45 mins', emoji: '🏋️', type: 'workout' },
  { day: 'Wed', focus: 'Legs', duration: '45 mins', emoji: '🦵', type: 'workout' },
  { day: 'Thu', focus: 'Core + Mobility', duration: '40 mins', emoji: '🧘', type: 'workout' },
  { day: 'Fri', focus: 'Shoulders', duration: '45 mins', emoji: '🤸', type: 'workout' },
  { day: 'Sat', focus: 'Full Body / Cardio', duration: '45 mins', emoji: '⚡', type: 'workout' },
  { day: 'Sun', focus: 'Rest Day', duration: 'Active Recovery', emoji: '😌', type: 'rest' },
]

export const WARMUP = [
  { name: 'Neck Rotations', duration: '30 sec' },
  { name: 'Hip Rotations', duration: '30 sec' },
  { name: 'Ankle Circles', duration: '30 sec' },
  { name: 'Arm Circles', duration: '30 sec' },
  { name: 'Bodyweight Squats', duration: '10 reps' },
]

export const MAIN_WORKOUT = [
  { name: 'Squats', sets: 3, reps: '12', rest: '60 sec', ai: 'live' },
  { name: 'Lunges', sets: 3, reps: '12', rest: '60 sec', ai: 'live' },
  { name: 'Leg Press', sets: 3, reps: '10', rest: '90 sec', ai: 'soon' },
  { name: 'Romanian Deadlift', sets: 3, reps: '10', rest: '90 sec', ai: 'live' },
  { name: 'Calf Raises', sets: 3, reps: '15', rest: '45 sec', ai: 'soon' },
]

export const COOLDOWN = [
  { name: 'Hamstring Stretch', duration: '30 sec' },
  { name: 'Quad Stretch', duration: '30 sec' },
  { name: 'Hip Flexor Stretch', duration: '30 sec' },
  { name: 'Calf Stretch', duration: '30 sec' },
]

export const EXERCISES = [
  { id: 1, name: 'Barbell Bench Press', equipment: 'Barbell', difficulty: 'Intermediate', image: '💪' },
  { id: 2, name: 'Incline Dumbbell Press', equipment: 'Dumbbell', difficulty: 'Intermediate', image: '🏋️' },
  { id: 3, name: 'Cable Fly', equipment: 'Cable', difficulty: 'Beginner', image: '🔗' },
  { id: 4, name: 'Push Ups', equipment: 'Bodyweight', difficulty: 'Beginner', image: '🤸' },
  { id: 5, name: 'Dumbbell Pullover', equipment: 'Dumbbell', difficulty: 'Advanced', image: '💪' },
  { id: 6, name: 'Chest Dips', equipment: 'Bodyweight', difficulty: 'Advanced', image: '⬇️' },
]

export const BODY_PARTS = [
  { id: 'chest', label: 'Chest', icon: '💪' },
  { id: 'back', label: 'Back', icon: '🔙' },
  { id: 'shoulders', label: 'Shoulders', icon: '🤸' },
  { id: 'biceps', label: 'Biceps', icon: '💪' },
  { id: 'triceps', label: 'Triceps', icon: '🦾' },
  { id: 'legs', label: 'Legs', icon: '🦵' },
  { id: 'core', label: 'Core', icon: '🎯' },
  { id: 'full', label: 'Full Body', icon: '⚡' },
]
