import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { addNewCar, getCars } from './api/carApi.js'
import Layout from './components/Layout.jsx'
import AddCarPage from './pages/AddCarPage.jsx'
import Admin from './pages/Admin.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Signup from './pages/Signup.jsx'

function carKey(car) {
  return car?._id ?? car?.id
}

export default function App() {
  const [cars, setCars] = useState([])
  const [errors, setErrors] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [bookings, setBookings] = useState([])

  async function addCar(car) {
    setIsLoading(true)
    setErrors([])
    try {
      const response = await addNewCar(car)
      setCars((prev) => [...prev, response.data])
    } catch (error) {
      const message =
        error.response?.data?.error || error.message || 'Failed to add car'
      setErrors((prev) => [...prev, new Error(message)])
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  function addBooking(booking) {
    setBookings((prev) => [...prev, booking])
    setCars((prevCars) =>
      prevCars.map((c) =>
        carKey(c) === carKey(booking.car) ? { ...c, available: false } : c,
      ),
    )
  }

  function cancelBooking(carId) {
    setBookings((prev) =>
      prev.filter((b) => carKey(b.car) !== carId),
    )
    setCars((prevCars) =>
      prevCars.map((c) =>
        carKey(c) === carId ? { ...c, available: true } : c,
      ),
    )
  }

  const availableCars = cars.filter((car) => car?.available).length

  useEffect(() => {
    document.title = `Car-ify | ${availableCars} cars available`
  }, [availableCars])

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await getCars()
        const data = response.data
        setCars(Array.isArray(data) ? data.filter(Boolean) : [])
      } catch (error) {
        setErrors((prev) => [...prev, error])
      } finally {
        setIsLoading(false)
      }
    }
    loadCars()
  }, [])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Home
              cars={cars}
              addBooking={addBooking}
              isLoading={isLoading}
              errors={errors}
            />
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
