import axios from 'axios'

const api = axios.create({
  baseURL: '/auth',
})

export const registerUser = (user) => api.post('/register', user)

export const loginUser = (user) => api.post('/login', user)
