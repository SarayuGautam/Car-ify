import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { getMe } from './api/authApi.js'
import { cancelBooking, createBooking, getBookings } from './api/bookingApi.js'
import { addNewCar, getCars } from './api/carApi.js'
import Layout from './components/Layout.jsx'
import { ProtectedRoutes } from './components/ProtectedRoutes.jsx'
import AddCarPage from './pages/AddCarPage.jsx'
import Admin from './pages/Admin.jsx'
import AIRecommendPage from './pages/AIRecommendPage.jsx'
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
  const [isAuthLoading, setIsAuthLoading] = useState(true)
  const [bookings, setBookings] = useState([])
  const [currentUser, setCurrentUser] = useState(null)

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

  async function handleCreateBooking(bookingInfo) {
    try {
      setErrors([])
      const response = await createBooking({
        carId: bookingInfo.car._id ?? bookingInfo.car.id,
        start: bookingInfo.start,
        end: bookingInfo.end,
      })
      const newBooking = response.data
      setBookings((prev) => [...prev, newBooking])

      setCars((prevCars) =>
        prevCars.map((c) => {
          if (carKey(c) === carKey(newBooking.car)) {
            return { ...c, available: false }
          }
          return c
        }),
      )
    } catch (error) {
      setErrors((prev) => [...prev, error])
      throw error
    }
  }

  async function handleCancelBooking(bookingId) {
    try {
      await cancelBooking(bookingId)
      const target = bookings.find(
        (b) => b._id === bookingId || String(b._id) === String(bookingId),
      )
      setBookings((prevBookings) =>
        prevBookings.filter(
          (b) => b._id !== bookingId && String(b._id) !== String(bookingId),
        ),
      )
      const targetCarId = target?.car?._id ?? target?.car?.id
      if (targetCarId) {
        setCars((prevCars) =>
          prevCars.map((c) => {
            if (
              c._id === target?.car?._id ||
              String(c._id) === String(target?.car?._id) ||
              c.id === targetCarId
            ) {
              return { ...c, available: true }
            }
            return c
          }),
        )
      }
    } catch (error) {
      setErrors((prev) => [...prev, error])
    }
  }

  const availableCars = cars?.filter((car) => car?.available).length ?? 0

  useEffect(() => {
    document.title = `Car-ify | ${availableCars} cars available`
  }, [availableCars])

  useEffect(() => {
    async function loadCars() {
      try {
        const response = await getCars()
        const newCars = response.data
        if (Array.isArray(newCars)) {
          setCars(newCars.filter(Boolean))
        } else {
          setCars([])
        }
      } catch (error) {
        setErrors((prev) => [...prev, error])
      } finally {
        setIsLoading(false)
      }
    }
    loadCars()
  }, [])

  useEffect(() => {
    async function loadCurrentUser() {
      try {
        const response = await getMe()
        const user = response.data
        setCurrentUser(user)
      } catch {
        setCurrentUser(null)
      } finally {
        setIsAuthLoading(false)
      }
    }
    loadCurrentUser()
  }, [])

  useEffect(() => {
    async function loadBookings() {
      if (!currentUser) return
      try {
        const response = await getBookings()
        const data = response.data
        if (Array.isArray(data)) {
          setBookings(data.filter(Boolean))
        } else {
          setBookings([])
        }
      } catch {
        setBookings([])
      }
    }
    loadBookings()
  }, [currentUser])

  return (
    <Routes>
      <Route element={<Layout currentUser={currentUser} />}>
        <Route
          index
          element={
            <Home
              cars={cars}
              addBooking={handleCreateBooking}
              isLoading={isLoading}
              errors={errors}
            />
          }
        />

        <Route
          path="ai-recommend"
          element={
            <AIRecommendPage cars={cars} addBooking={handleCreateBooking} />
          }
        />

        <Route
          element={
            <ProtectedRoutes
              currentUser={currentUser}
              isAuthLoading={isAuthLoading}
              adminOnly={true}
            />
          }
        >
          <Route path="add-car" element={<AddCarPage onAdd={addCar} />} />
          <Route path="admin" element={<Admin cars={cars} />} />
        </Route>

        <Route
          element={
            <ProtectedRoutes
              currentUser={currentUser}
              isAuthLoading={isAuthLoading}
            />
          }
        >
          <Route
            path="my-bookings"
            element={
              <MyBookings
                bookings={bookings}
                cancelBooking={handleCancelBooking}
              />
            }
          />
        </Route>

        <Route path="login" element={<Login onLogin={setCurrentUser} />} />
        <Route path="signup" element={<Signup onSignup={setCurrentUser} />} />
      </Route>
    </Routes>
  )
}
