import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const { register } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await register(form.username, form.email, form.password)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Register</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} style={styles.input} />
        <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={styles.input} />
        <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} style={styles.input} />
        <button style={styles.btn}>Register</button>
        <p style={{ marginTop: 12 }}>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  )
}

const styles = {
  wrapper: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  form: { display: 'flex', flexDirection: 'column', width: 340, padding: 32, background: '#fff', borderRadius: 8, boxShadow: '0 2px 12px rgba(0,0,0,.1)' },
  input: { margin: '8px 0', padding: 10, border: '1px solid #ddd', borderRadius: 4 },
  btn: { padding: 10, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', marginTop: 8 },
  error: { color: '#e94560', fontSize: 14 }
}
