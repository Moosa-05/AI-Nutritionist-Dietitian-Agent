import { useMemo, useState } from 'react'
import { Route, Routes, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Onboarding from './pages/Onboarding'
import Chat from './pages/Chat'
import MealPlanner from './pages/MealPlanner'
import BMICalculator from './pages/BMICalculator'
import Profile from './pages/Profile'
import Splash from './pages/Splash'
import Login from './pages/Login'
import Register from './pages/Register'
import { UserProfile, ChatMessage } from './types'

const initialProfile: UserProfile = {
  name: 'Alex',
  age: 30,
  gender: 'Female',
  heightCm: 170,
  weightKg: 70,
  activityLevel: 'Moderate',
  healthGoal: 'General wellness',
  medicalConditions: ['Hypertension'],
  allergies: ['Peanuts'],
  preferences: ['Vegetarian'],
}

import Logo from './components/Logo'

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const isAuth = localStorage.getItem('auth_token') !== null
  return isAuth ? children : <Navigate to="/login" replace />
}

function App() {
  const [profile, setProfile] = useState<UserProfile>(initialProfile)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.clear()
    sessionStorage.clear()
    setShowLogoutModal(false)
    navigate('/login')
  }
  
  const hideHeader = ['/', '/splash', '/login', '/register'].includes(location.pathname)

  const navItems = useMemo(
    () => [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'AI Assistant', to: '/chat' },
      { label: 'Meal Planner', to: '/meal-planner' },
      { label: 'BMI', to: '/bmi' },
      { label: 'Profile', to: '/profile' },
    ],
    [],
  )

  return (
    <div className="app-shell">
      {!hideHeader && (
        <header className="header">
          <div className="brand">
            <Logo className="brand__logo" />
            <div className="brand__text">
              <h1 className="brand__title">Clinical Organic</h1>
              <p className="brand__subtitle">AI Nutritionist & Dietitian Agent</p>
            </div>
          </div>
          <nav className="nav-links">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'nav-item nav-item--active' : 'nav-item')}
              >
                {item.label}
              </NavLink>
            ))}
            <button 
              className="nav-item" 
              style={{ marginTop: 'auto', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => setShowLogoutModal(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
              Logout
            </button>
          </nav>
        </header>
      )}

      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard profile={profile} /></ProtectedRoute>} />
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding profile={profile} onChange={setProfile} /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat profile={profile} messages={messages} setMessages={setMessages} /></ProtectedRoute>} />
        <Route path="/meal-planner" element={<ProtectedRoute><MealPlanner profile={profile} /></ProtectedRoute>} />
        <Route path="/bmi" element={<ProtectedRoute><BMICalculator /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile profile={profile} onChange={setProfile} /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {showLogoutModal && (
        <div className="modal-overlay animate-fade-in" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div className="page-card animate-slide-up" style={{ width: '100%', maxWidth: '400px', background: 'white', padding: '32px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
            <h2 className="section-title" style={{ marginTop: 0 }}>Logout</h2>
            <p className="paragraph-muted" style={{ marginBottom: '24px' }}>Are you sure you want to logout? You will need to log in again to access your personalized nutrition plan.</p>
            <div className="wrap-row" style={{ justifyContent: 'flex-end', gap: '12px' }}>
              <button className="button button--secondary" onClick={() => setShowLogoutModal(false)}>Cancel</button>
              <button className="button" style={{ background: '#E06666' }} onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
