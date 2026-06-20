import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api/axios'

export default function EditPost() {
  const [form, setForm] = useState({ title: '', content: '' })
  const [error, setError] = useState('')
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => {
      setForm({ title: res.data.title, content: res.data.content })
    }).catch(() => navigate('/dashboard'))
  }, [id])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.put(`/posts/${id}`, form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post')
    }
  }

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>Edit Post</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={styles.input} />
        <textarea placeholder="Content" rows={6} value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} style={styles.input} />
        <button style={styles.btn}>Update</button>
      </form>
    </div>
  )
}

const styles = {
  wrapper: { maxWidth: 600, margin: '40px auto', padding: 24 },
  form: { display: 'flex', flexDirection: 'column', background: '#fff', padding: 32, borderRadius: 8, boxShadow: '0 2px 12px rgba(0,0,0,.1)' },
  input: { margin: '8px 0', padding: 10, border: '1px solid #ddd', borderRadius: 4, fontFamily: 'inherit' },
  btn: { padding: 10, background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', marginTop: 8 },
  error: { color: '#e94560', fontSize: 14 }
}
