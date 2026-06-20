import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const [posts, setPosts] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    api.get('/posts').then(res => setPosts(res.data.data || res.data)).catch(console.log)
  }, [])

  async function handleDelete(id) {
    if (!confirm('Delete this post?')) return
    try {
      await api.delete(`/posts/${id}`)
      setPosts(posts.filter(p => p._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div style={styles.container}>
      <h2>All Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map(post => (
        <div key={post._id} style={styles.card}>
          <Link to={`/posts/${post._id}`} style={styles.title}>{post.title}</Link>
          <p style={styles.meta}>by {post.author?.username || 'Unknown'}</p>
          <p>{post.content?.slice(0, 150)}</p>
          {user && post.author?._id === user._id && (
            <div style={styles.actions}>
              <Link to={`/edit/${post._id}`} style={styles.editBtn}>Edit</Link>
              <button onClick={() => handleDelete(post._id)} style={styles.delBtn}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

const styles = {
  container: { maxWidth: 800, margin: '0 auto', padding: 24 },
  card: { background: '#fff', padding: 20, borderRadius: 8, marginBottom: 16, boxShadow: '0 1px 6px rgba(0,0,0,.08)' },
  title: { fontSize: 20, fontWeight: 600, color: '#1a1a2e', textDecoration: 'none' },
  meta: { color: '#888', fontSize: 13, margin: '4px 0 8px' },
  actions: { display: 'flex', gap: 8, marginTop: 12 },
  editBtn: { padding: '6px 14px', background: '#1a1a2e', color: '#fff', textDecoration: 'none', borderRadius: 4, fontSize: 13 },
  delBtn: { padding: '6px 14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 13 }
}
