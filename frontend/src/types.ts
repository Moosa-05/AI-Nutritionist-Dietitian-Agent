export type ActivityLevel = 'Low' | 'Moderate' | 'High'

export interface UserProfile {
  name: string
  age: number
  gender: string
  heightCm: number
  weightKg: number
  activityLevel: ActivityLevel
  healthGoal?: string
  medicalConditions: string[]
  allergies: string[]
  preferences: string[]
}

export interface BMICalculation {
  bmi: number
  category: string
  recommendation: string
}

export interface NutritionInsight {
  calories: number
  protein: number
  carbohydrates: number
  fat: number
  waterIntake: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}
