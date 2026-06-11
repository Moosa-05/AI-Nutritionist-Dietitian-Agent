import { FormEvent, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = (e: FormEvent) => {
    e.preventDefault()
    localStorage.setItem('auth_token', 'mock_token')
    // Mock register step, redirect to onboarding
    navigate('/onboarding')
  }

  return (
    <div className="auth-shell">
      <div className="page-card auth-card">
        <div className="auth-header">
          <div className="brand__mark auth-mark" />
          <h1 className="section-title">Create Account</h1>
          <p className="paragraph-muted">Start your personalized nutrition journey</p>
        </div>
        
        <form onSubmit={handleRegister} className="grid">
          <div>
            <label className="label" htmlFor="register-name">Full Name</label>
            <input 
              id="register-name"
              type="text" 
              className="input" 
              placeholder="Jane Doe"
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="label" htmlFor="register-email">Email Address</label>
            <input 
              id="register-email"
              type="email" 
              className="input" 
              placeholder="you@example.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="label" htmlFor="register-password">Password</label>
            <input 
              id="register-password"
              type="password" 
              className="input" 
              placeholder="Create a secure password"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button className="button button--spaced" type="submit">Register</button>
        </form>
        
        <div className="auth-footer">
          <span className="paragraph-muted">Already have an account? </span>
          <Link to="/login" className="link-action">Log In</Link>
        </div>
      </div>
    </div>
  )
}
