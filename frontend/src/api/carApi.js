import axios from 'axios'

const api = axios.create({
  baseURL: '/cars',
  withCredentials: true,
})

export const getCars = () => api.get('/')

export const addNewCar = (newCar) => api.post('/', newCar)

export const updateCar = (carId, carDetails) => api.put(`/${carId}`, carDetails)

export const deleteCar = (carId) => api.delete(`/${carId}`)
