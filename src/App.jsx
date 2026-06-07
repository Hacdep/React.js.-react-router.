import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Users from './pages/Users'
import Posts from './pages/Posts'
import Todos from './pages/Todos'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Logo</div>
        <div className="nav-links">
          <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Users
          </NavLink>
          <NavLink to="/posts" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Post
          </NavLink>
          <NavLink to="/todos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Todos
          </NavLink>
        </div>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/todos" element={<Todos />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
