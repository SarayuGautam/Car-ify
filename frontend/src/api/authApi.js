import axios from 'axios'

const APIURL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${APIURL}/auth`,
  withCredentials: true,
})

export const registerUser = (user) => api.post('/register', user)

export const loginUser = (user) => api.post('/login', user)

export const logoutUser = () => api.post('/logout')

export const getMe = () => api.get('/me')
