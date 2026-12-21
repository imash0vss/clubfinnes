import { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import { getCurrentUser, setCurrentUser, getEnrolled, saveEnrolled } from './storage'
import type { User } from './types'

export default function App() {
  const [user, setUser] = useState<User | null>(getCurrentUser)
  const [enrolled, setEnrolled] = useState<number[]>([])
  const navigate = useNavigate()

  // при входе/выходе читаем записи пользователя из localStorage
  useEffect(() => {
    setEnrolled(user ? getEnrolled(user.email) : [])
  }, [user])

  function handleLogin(u: User) {
    setCurrentUser(u)
    setUser(u)
    navigate('/dashboard')
  }

  function handleLogout() {
    setCurrentUser(null)
    setUser(null)
    navigate('/')
  }

  function updateEnrolled(ids: number[]) {
    if (!user) return
    setEnrolled(ids)
    saveEnrolled(user.email, ids)
  }

  function handleEnroll(id: number) {
    if (!user) {
      navigate('/login')
      return
    }
    if (!enrolled.includes(id)) updateEnrolled([...enrolled, id])
  }

  function handleCancel(id: number) {
    updateEnrolled(enrolled.filter((x) => x !== id))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header user={user} onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home enrolled={enrolled} onEnroll={handleEnroll} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute user={user}>
                <Dashboard user={user!} enrolled={enrolled} onCancel={handleCancel} onLogout={handleLogout} />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
