import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav style={styles.nav}>
      <Link to="/dashboard" style={styles.logo}>PostsApp</Link>
      <div>
        {user ? (
          <>
            <Link to="/create" style={styles.link}>New Post</Link>
            <button onClick={logout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#1a1a2e', color: '#fff' },
  logo: { color: '#e94560', fontWeight: 'bold', fontSize: 20, textDecoration: 'none' },
  link: { color: '#fff', textDecoration: 'none', marginLeft: 16 },
  btn: { marginLeft: 16, padding: '6px 14px', background: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }
}
