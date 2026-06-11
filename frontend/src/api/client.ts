import axios from 'axios'
import { BMICalculation, NutritionInsight, UserProfile, ChatMessage } from '../types'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json' },
})

export async function submitProfile(profile: UserProfile) {
  const response = await api.put('/profile', profile)
  return response.data
}

export async function calculateBMI(heightCm: number, weightKg: number) {
  const response = await api.post<BMICalculation>('/nutrition/bmi', { heightCm, weightKg })
  return response.data
}

export async function getNutritionInsights(profile: UserProfile) {
  const response = await api.post<NutritionInsight>('/nutrition/insights', profile)
  return response.data
}

export async function sendChatMessage(message: string, profile: UserProfile) {
  const response = await api.post<{ messages: ChatMessage[] }>('/ai/chat', {
    prompt: message,
    profile,
  })
  return response.data.messages
}

export async function generateMealPlan(profile: UserProfile, goal: string) {
  const response = await api.post('/ai/meal-plan', { goal, profile })
  return response.data
}
