import { createContext, useContext, useState } from 'react'
import { loginUser, registerUser } from '../api/authApi.js'

const AuthContext = createContext(null)
const STORAGE_KEY = 'carify-user'

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  function saveUser(nextUser) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  async function login(credentials) {
    const response = await loginUser(credentials)
    saveUser(response.data.data)
    return response.data.data
  }

  async function register(details) {
    const response = await registerUser(details)
    saveUser(response.data.data)
    return response.data.data
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
