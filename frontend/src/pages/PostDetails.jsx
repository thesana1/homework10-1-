import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function PostDetails() {
  const [post, setPost] = useState(null)
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/posts/${id}`).then(res => setPost(res.data)).catch(() => navigate('/dashboard'))
  }, [id])

  async function handleDelete() {
    if (!confirm('Delete this post?')) return
    try {
      await api.delete(`/posts/${id}`)
      navigate('/dashboard')
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    }
  }

  if (!post) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>

  const isOwner = user && post.author?._id === user._id

  return (
    <div style={styles.container}>
      <h1>{post.title}</h1>
      <p style={styles.meta}>by {post.author?.username || 'Unknown'}</p>
      <p style={styles.content}>{post.content}</p>
      {isOwner && (
        <div style={styles.actions}>
          <Link to={`/edit/${post._id}`} style={styles.editBtn}>Edit</Link>
          <button onClick={handleDelete} style={styles.delBtn}>Delete</button>
        </div>
      )}
      <Link to="/dashboard" style={styles.back}>Back to Dashboard</Link>
    </div>
  )
}

const styles = {
  container: { maxWidth: 700, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 12px rgba(0,0,0,.1)' },
  meta: { color: '#888', fontSize: 14, margin: '8px 0 20px' },
  content: { lineHeight: 1.7, fontSize: 16 },
  actions: { display: 'flex', gap: 8, marginTop: 24 },
  editBtn: { padding: '8px 18px', background: '#1a1a2e', color: '#fff', textDecoration: 'none', borderRadius: 4, fontSize: 14 },
  delBtn: { padding: '8px 18px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 14 },
  back: { display: 'inline-block', marginTop: 20, color: '#1a1a2e' }
}
