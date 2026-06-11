import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login')
    }, 2500)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="splash-shell">
      <div className="brand splash-brand">
        <Logo className="brand__logo splash-mark" />
        <div className="brand__text">
          <h1 className="brand__title splash-title">Clinical Organic</h1>
          <p className="brand__subtitle splash-subtitle">AI Nutritionist & Dietitian Agent</p>
        </div>
      </div>
    </div>
  )
}
