import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { BookingProvider } from './context/BookingContext'
import Layout from './components/Layout'
import CARS from './data/cars.js'
import AddCarPage from './pages/AddCarPage'
import Admin from './pages/Admin'
import Home from './pages/Home'
import Login from './pages/Login'
import MyBookings from './pages/MyBookings'
import Signup from './pages/Signup'

export default function App() {
  const [cars, setCars] = useState(CARS)
  const [bookings, setBookings] = useState([])

  let availableCars = cars.filter(c => c.available).length

  useEffect(() => {
    document.title = `Clarify | ${availableCars} cars available`
  }, [availableCars])

  function addCar(car) {
    setCars([...cars, car])
  }

  function addBooking(booking) {
    setBookings([...bookings, booking])

    setCars(prevCars =>
      prevCars.map(c => {
        if (c.id === booking.car.id) {
          return { ...c, available: false }
        }
        return c
      }),
    )
  }

  function cancelBooking(carId) {
    setBookings(prevBookings => prevBookings.filter(b => b.car.id !== carId))
    setCars(prevCars =>
      prevCars.map(c => {
        if (c.id === carId) {
          return { ...c, available: true }
        }
        return c
      }),
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <BookingProvider value={{ addBooking }}>
              <Home cars={cars} />
            </BookingProvider>
          }
        />
        <Route path='add-car' element={<AddCarPage onAdd={addCar} />} />
        <Route
          path='my-bookings'
          element={
            <MyBookings bookings={bookings} cancelBooking={cancelBooking} />
          }
        />
        <Route path='admin' element={<Admin cars={cars} />} />
        <Route path='login' element={<Login />} />
        <Route path='signup' element={<Signup />} />
      </Route>
    </Routes>
  )
}
