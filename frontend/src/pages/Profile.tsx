import React, { useState, FormEvent } from 'react'
import { UserProfile, ActivityLevel } from '../types'
import { submitProfile } from '../api/client'

interface Props {
  profile: UserProfile
  onChange: (profile: UserProfile) => void
}

const levels: ActivityLevel[] = ['Low', 'Moderate', 'High']

const TagInput = ({ label, tags, onChange }: { label: string; tags: string[]; onChange: (newTags: string[]) => void }) => {
  const [inputValue, setInputValue] = useState('')

  const handleAdd = () => {
    const val = inputValue.trim()
    if (val && !tags.includes(val)) {
      onChange([...tags, val])
      setInputValue('')
    }
  }

  const handleRemove = (tagToRemove: string) => {
    onChange(tags.filter(tag => tag !== tagToRemove))
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  return (
    <div className="label" style={{ marginTop: '1rem', fontWeight: 600 }}>
      {label}
      {tags.length > 0 && (
        <div className="wrap-row" style={{ marginTop: '8px', marginBottom: '8px' }}>
          {tags.map(tag => (
            <span key={tag} className="chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              {tag} 
              <button 
                type="button" 
                onClick={() => handleRemove(tag)} 
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', lineHeight: 1, padding: 0, color: 'inherit', opacity: 0.6 }}
                aria-label={`Remove ${tag}`}
              >×</button>
            </span>
          ))}
        </div>
      )}
      <div style={{ display: 'flex', gap: '8px', marginTop: tags.length === 0 ? '8px' : '0' }}>
        <input 
          className="input" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          onKeyDown={onKeyDown}
          placeholder={`Add ${label.toLowerCase()}...`}
        />
        <button type="button" className="button button--secondary" onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}

export default function Profile({ profile, onChange }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [form, setForm] = useState(profile)
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState('')

  const update = (field: keyof UserProfile, value: any) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSave = async (event: FormEvent) => {
    event.preventDefault()
    setLoading(true)
    setNotification('')
    try {
      const response = await submitProfile(form)
      // Update global state
      onChange(form)
      setNotification('Profile saved successfully!')
      setTimeout(() => setNotification(''), 3000)
      setIsEditing(false)
    } catch (error) {
      setNotification('Failed to save profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setForm(profile)
    setIsEditing(false)
    setNotification('')
  }

  if (isEditing) {
    return (
      <form className="page-card animate-fade-in" onSubmit={handleSave}>
        <h2 className="section-title">Edit Profile</h2>
        {notification && <div className="paragraph-muted" style={{ marginBottom: '1rem', color: 'red' }}>{notification}</div>}
        <div className="grid grid-2">
          <label className="label">
            Name
            <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} required />
          </label>
          <label className="label">
            Age
            <input type="number" className="input" value={form.age} onChange={(e) => update('age', Number(e.target.value))} required />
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
            <input type="number" className="input" value={form.heightCm} onChange={(e) => update('heightCm', Number(e.target.value))} required />
          </label>
          <label className="label">
            Weight (kg)
            <input type="number" className="input" value={form.weightKg} onChange={(e) => update('weightKg', Number(e.target.value))} required />
          </label>
          <label className="label">
            Activity Level
            <select className="select" value={form.activityLevel} onChange={(e) => update('activityLevel', e.target.value as ActivityLevel)}>
              {levels.map((item) => (<option key={item}>{item}</option>))}
            </select>
          </label>
        </div>

        <label className="label" style={{ marginTop: '1rem' }}>
          Health Goal
          <input className="input" value={form.healthGoal || ''} onChange={(e) => update('healthGoal', e.target.value)} />
        </label>
        <TagInput 
          label="Medical Conditions" 
          tags={form.medicalConditions} 
          onChange={(newTags) => update('medicalConditions', newTags)} 
        />
        <TagInput 
          label="Allergies" 
          tags={form.allergies} 
          onChange={(newTags) => update('allergies', newTags)} 
        />
        <TagInput 
          label="Food Preferences" 
          tags={form.preferences} 
          onChange={(newTags) => update('preferences', newTags)} 
        />
        
        <div className="wrap-row" style={{ marginTop: '1.5rem' }}>
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button className="button" type="button" onClick={handleCancel} disabled={loading} style={{ background: '#e0e0e0', color: '#333' }}>
            Cancel
          </button>
        </div>
      </form>
    )
  }

  return (
    <section className="page-card animate-fade-in">
      <div className="wrap-row" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 className="section-title" style={{ margin: 0 }}>User Profile</h2>
        <button className="button" onClick={() => setIsEditing(true)}>Edit Profile</button>
      </div>
      {notification && <div className="paragraph-muted" style={{ marginBottom: '1rem', color: 'green' }}>{notification}</div>}
      <div className="grid grid-2 card-gap">
        <div className="small-card">
          <strong>Name</strong>
          <p>{profile.name}</p>
        </div>
        <div className="small-card">
          <strong>Age</strong>
          <p>{profile.age}</p>
        </div>
        <div className="small-card">
          <strong>Gender</strong>
          <p>{profile.gender}</p>
        </div>
        <div className="small-card">
          <strong>Health Goal</strong>
          <p>{profile.healthGoal || 'Not specified'}</p>
        </div>
        <div className="small-card">
          <strong>Height</strong>
          <p>{profile.heightCm} cm</p>
        </div>
        <div className="small-card">
          <strong>Weight</strong>
          <p>{profile.weightKg} kg</p>
        </div>
        <div className="small-card">
          <strong>Activity</strong>
          <p>{profile.activityLevel}</p>
        </div>
      </div>
      <div className="section-block">
        <h3 className="section-title">Health Conditions</h3>
        <div className="wrap-row">
          {profile.medicalConditions.length > 0 ? profile.medicalConditions.map((condition) => (
            <span key={condition} className="chip">{condition}</span>
          )) : <span className="paragraph-muted">None reported</span>}
        </div>
      </div>
      <div className="section-block">
        <h3 className="section-title">Preferences & Allergies</h3>
        <div className="wrap-row">
          {profile.preferences.map((preference) => (
            <span key={preference} className="chip">{preference}</span>
          ))}
          {profile.allergies.map((allergy) => (
            <span key={allergy} className="chip chip--alert">{allergy}</span>
          ))}
          {profile.preferences.length === 0 && profile.allergies.length === 0 && <span className="paragraph-muted">None</span>}
        </div>
      </div>
    </section>
  )
}
