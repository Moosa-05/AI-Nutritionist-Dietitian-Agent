import { FormEvent, useState } from 'react'
import { UserProfile, ActivityLevel } from '../types'

interface Props {
  profile: UserProfile
  onChange: (profile: UserProfile) => void
}

const levels: ActivityLevel[] = ['Low', 'Moderate', 'High']

export default function Onboarding({ profile, onChange }: Props) {
  const [form, setForm] = useState(profile)

  const update = (field: keyof UserProfile, value: any) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const save = (event: FormEvent) => {
    event.preventDefault()
    onChange(form)
  }

  return (
    <form className="page-card" onSubmit={save}>
      <h2 className="section-title">Onboarding</h2>
      <div className="grid grid-2">
        <label className="label">
          Name
          <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
        </label>
        <label className="label">
          Age
          <input type="number" className="input" value={form.age} onChange={(e) => update('age', Number(e.target.value))} />
        </label>
        <label className="label">
          Gender
          <select className="select" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
          </select>
        </label>
        <label className="label">
          Height (cm)
          <input type="number" className="input" value={form.heightCm} onChange={(e) => update('heightCm', Number(e.target.value))} />
        </label>
        <label className="label">
          Weight (kg)
          <input type="number" className="input" value={form.weightKg} onChange={(e) => update('weightKg', Number(e.target.value))} />
        </label>
        <label className="label">
          Activity Level
          <select className="select" value={form.activityLevel} onChange={(e) => update('activityLevel', e.target.value as ActivityLevel)}>
            {levels.map((item) => (<option key={item}>{item}</option>))}
          </select>
        </label>
      </div>

      <label className="label">
        Medical Conditions
        <input className="input" value={form.medicalConditions.join(', ')} onChange={(e) => update('medicalConditions', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} />
      </label>
      <label className="label">
        Allergies
        <input className="input" value={form.allergies.join(', ')} onChange={(e) => update('allergies', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} />
      </label>
      <label className="label">
        Food Preferences
        <input className="input" value={form.preferences.join(', ')} onChange={(e) => update('preferences', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} />
      </label>
      <button className="button" type="submit">Save Profile</button>
    </form>
  )
}
