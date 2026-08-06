import axios from 'axios'

const APIURL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${APIURL}/ai`,
  withCredentials: true,
})

export const getCarRecommendation = ({ budget, familyMembers }) => {
  return api.post('/recommend', { budget, familyMembers })
}

export const getCarRecommendationWithFallback = ({ budget, familyMembers }) => {
  return api.post('/recommend-with-fallback', { budget, familyMembers })
}

export const getGroqCarRecommendation = ({ budget, familyMembers }) => {
  return api.post('/recommend-groq', { budget, familyMembers })
}
