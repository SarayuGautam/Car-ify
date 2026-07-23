import axios from 'axios'

const api = axios.create({
  baseURL: '/cars',
})

api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('carify-user')
  if (raw) {
    try {
      const user = JSON.parse(raw)
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`
      }
    } catch {
      localStorage.removeItem('carify-user')
    }
  }
  return config
})

export const getCars = () => api.get('/')

export const addNewCar = (newCar) => api.post('/', newCar)

export const updateCar = (carId, carDetails) => api.put(`/${carId}`, carDetails)

export const deleteCar = (carId) => api.delete(`/${carId}`)
