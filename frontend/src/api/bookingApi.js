import axios from 'axios'

const APIURL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: `${APIURL}/bookings`,
  withCredentials: true,
})

export const getBookings = () => {
  return api.get('/')
}

export const createBooking = (newBooking) => {
  return api.post('/', newBooking)
}

export const getBookingById = (bookingId) => {
  return api.get(`/${bookingId}`)
}

export const cancelBooking = (bookingId) => {
  return api.delete(`/${bookingId}`)
}
