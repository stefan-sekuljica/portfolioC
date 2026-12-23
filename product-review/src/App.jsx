import { useState } from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import ReviewList from './components/ReviewList'

function App() {
  const [user, setUser] = useState(null)
  const [authView, setAuthView] = useState('login')

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
    setAuthView('login')
  }

  if (user === null) {
    if (authView === 'register') {
      return <RegisterForm onLogin={handleLogin} onSwitch={() => setAuthView('login')} />
    }
    return <LoginForm onLogin={handleLogin} onSwitch={() => setAuthView('register')} />
  }

  return (
    <div className="app">
      <header>
        <span>{user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}

export default App