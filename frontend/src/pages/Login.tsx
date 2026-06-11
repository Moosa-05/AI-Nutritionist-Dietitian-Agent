import { FormEvent, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../components/Logo'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    localStorage.setItem('auth_token', 'mock_token')
    // Mock login step
    navigate('/dashboard')
  }

  return (
    <div className="auth-shell">
      <div className="page-card auth-card">
        <div className="auth-header">
          <Logo className="brand__logo auth-mark" />
          <h1 className="section-title">Welcome Back</h1>
          <p className="paragraph-muted">Log in to access your AI Dietitian</p>
        </div>
        
        <form onSubmit={handleLogin} className="grid">
          <div>
            <label className="label" htmlFor="login-email">Email Address</label>
            <input 
              id="login-email"
              type="email" 
              className="input" 
              placeholder="you@example.com"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="label" htmlFor="login-password">Password</label>
            <input 
              id="login-password"
              type="password" 
              className="input" 
              placeholder="Enter your password"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button className="button button--spaced" type="submit">Log In</button>
        </form>
        
        <div className="auth-footer">
          <span className="paragraph-muted">Don't have an account? </span>
          <Link to="/register" className="link-action">Register</Link>
        </div>
      </div>
    </div>
  )
}
