import { useEffect, useState } from 'react'
import { UserProfile, BMICalculation, NutritionInsight } from '../types'
import { calculateBMI, getNutritionInsights } from '../api/client'
import { downloadPDF } from '../utils/exportUtils'
import Logo from '../components/Logo'

interface Props {
  profile: UserProfile
}

const calculateDailyCalories = (profile: UserProfile) => {
  const { age, gender, heightCm, weightKg, activityLevel } = profile
  const multiplier = activityLevel === 'High' ? 1.55 : activityLevel === 'Moderate' ? 1.35 : 1.2
  const base = gender === 'Male'
    ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
    : 10 * weightKg + 6.25 * heightCm - 5 * age - 161

  return Math.round(base * multiplier)
}

export default function Dashboard({ profile }: Props) {
  const [bmi, setBmi] = useState<BMICalculation | null>(null)
  const [insight, setInsight] = useState<NutritionInsight | null>(null)

  useEffect(() => {
    calculateBMI(profile.heightCm, profile.weightKg).then(setBmi)
    getNutritionInsights(profile).then(setInsight)
  }, [profile])

  return (
    <div className="animate-fade-in">
      <section className="page-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="section-title">Welcome back, {profile.name}</h2>
          <p className="paragraph-muted" style={{ margin: 0 }}>Personalized nutrition guidance built around your health profile and goals.</p>
        </div>
        <button 
          className="button button--secondary" 
          onClick={() => downloadPDF('dashboard-report-node')}
          title="Download Dashboard Report"
          data-html2canvas-ignore="true"
        >
          📄 Export Summary
        </button>
      </section>

      <div id="dashboard-report-node" style={{ padding: '4px' }}>
        <div className="grid grid-2" style={{ gap: '24px' }}>
          <section className="page-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="section-title">Daily Summary</h3>
            <div className="grid card-grid">
              <div className="small-card">
                <strong>BMI Status</strong>
                <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#2D4B41', margin: '4px 0 0' }}>
                  {bmi ? `${bmi.bmi.toFixed(1)} — ${bmi.category}` : 'Loading...'}
                </p>
              </div>
              <div className="small-card">
                <strong>Calorie Target</strong>
                <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#2D4B41', margin: '4px 0 0' }}>
                  {calculateDailyCalories(profile)} kcal
                </p>
              </div>
              <div className="small-card">
                <strong>Current Weight</strong>
                <p style={{ margin: '4px 0 0' }}>{profile.weightKg} kg</p>
              </div>
              <div className="small-card">
                <strong>Health Goal</strong>
                <p style={{ margin: '4px 0 0' }}>{profile.healthGoal || 'General wellness'}</p>
              </div>
            </div>
          </section>

          <section className="page-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="section-title">Nutrition Snapshot</h3>
            {insight ? (
              <div className="grid card-grid">
                <div className="small-card">
                  <strong>Protein</strong>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#D97B66', margin: '4px 0 0' }}>{insight.protein} g</p>
                </div>
                <div className="small-card">
                  <strong>Carbs</strong>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#F6B26B', margin: '4px 0 0' }}>{insight.carbohydrates} g</p>
                </div>
                <div className="small-card">
                  <strong>Fat</strong>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#E06666', margin: '4px 0 0' }}>{insight.fat} g</p>
                </div>
                <div className="small-card">
                  <strong>Water Intake</strong>
                  <p style={{ fontSize: '1.2rem', fontWeight: 600, color: '#6FA8DC', margin: '4px 0 0' }}>{insight.waterIntake}</p>
                </div>
              </div>
            ) : (
              <div className="small-card" style={{ textAlign: 'center', padding: '32px' }}>
                <p className="paragraph-muted">Loading nutrition insights...</p>
              </div>
            )}
          </section>
        </div>

        <section className="page-card animate-slide-up" style={{ marginTop: '24px', animationDelay: '0.3s' }}>
          <h3 className="section-title">Quick AI Recommendation</h3>
          <p className="paragraph-muted">Try the AI assistant for tailored meal plans, hypertension food guidance, or high-protein breakfast ideas based on your specific profile metrics above.</p>
        </section>
      </div>
    </div>
  )
}
