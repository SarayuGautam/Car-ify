import { ObjectId } from 'mongodb'
import * as BookingModel from '../models/bookingModel.js'
import * as CarModel from '../models/carModel.js'

async function getBookings(req, res) {
  try {
    const bookings = await BookingModel.getBookingsByUser(req.user._id)
    return res.status(200).json(bookings)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function getBooking(req, res) {
  try {
    const booking = await BookingModel.getBookingById(req.params.id)
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    return res.status(200).json(booking)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function createBooking(req, res) {
  try {
    const { carId, start, end } = req.body
    const userObjectId = new ObjectId(req.user._id)
    const car = await CarModel.getCarById(carId)
    if (!car) {
      return res.status(404).json({ error: 'Car not found' })
    }
    if (!car.available) {
      return res.status(409).json({ error: 'Car is not available for the selected dates' })
    }

    const startDate = new Date(start)
    const endDate = new Date(end)
    const days = Math.max(
      1,
      Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)),
    )

    const booking = await BookingModel.addBooking({
      car: car._id,
      user: userObjectId,
      start,
      end,
      days,
      total: car.price * days,
    })

    await CarModel.setCarAvailability(car._id, false)

    return res.status(201).json(booking)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function deleteBooking(req, res) {
  try {
    const bookingId = req.params.id
    const userId = req.user._id
    const booking = await BookingModel.deleteBooking(bookingId, userId)
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }

    if (booking.car) {
      await CarModel.setCarAvailability(booking.car, true)
    }

    return res.status(200).json(booking)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

export { getBookings, getBooking, createBooking, deleteBooking }