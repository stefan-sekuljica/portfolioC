import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function RegisterForm({ onLogin, onSwitch }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!agreed) {
      setError('You must agree to the Terms and Conditions')
      return
    }

    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    if (!response.ok) {
      setError('Registration failed')
      return
    }

    const data = await response.json()
    sessionStorage.setItem('authToken', data.token)
    onLogin(data.user)
  }

  return (
    <div className="login-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="checkbox-row">
          <input
            id="agreed"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <label htmlFor="agreed">I agree to the Terms and Conditions</label>
        </div>

        <button type="submit">Register</button>
      </form>
      {error && <p className="error">{error}</p>}
      <p className="switch-link">
        Already have an account?{' '}
        <button type="button" onClick={onSwitch}>Login</button>
      </p>
    </div>
  )
}

export default RegisterForm