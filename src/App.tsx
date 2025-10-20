import './App.css'
import { Routes, Route } from 'react-router-dom'
import FormLogin from './pages/FormLogin'
import Register from './pages/Register'
import Home from './pages/Home'
import ProtectedRoutes from './components/ProtectedRoutes'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './services/firebaseConfig'
import { clearUserID, setUser } from './redux/slices/authSlice'
import type { RootState } from './redux/store'

function App() {
  const dispatch = useDispatch()
  const loading = useSelector((state: RootState) => state.auth.loading)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser(user.uid))
      } else {
        dispatch(clearUserID())
      }
    })
    return () => unsubscribe()
  }, [dispatch])

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '1.5rem'
      }}>
        Verificando sesión...
      </div>
    )
  }

  return (
  <Routes>
    <Route path="/login" element={<FormLogin />} />
    <Route path="/register" element={<Register />} />
    <Route path="/home" element={
    <ProtectedRoutes>
    <Home />
    </ProtectedRoutes>
    } />
  </Routes>
  )
}

export default App
