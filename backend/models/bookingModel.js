import { ObjectId } from 'mongodb'
import Booking from '../data/booking.js'

async function getBookings() {
  const bookings = await Booking.find().populate('car').populate('user')
  return bookings
}

async function getBookingsByUser(userId) {
  const userObjectId = new ObjectId(userId)
  const bookings = await Booking.find({ user: userObjectId })
    .populate('car')
    .populate('user')
  return bookings
}

async function getBookingById(bookingId) {
  const id = new ObjectId(bookingId)
  const booking = await Booking.findById(id).populate('car').populate('user')
  return booking
}

async function addBooking(newBooking) {
  const addedBooking = await Booking.create(newBooking)
  return addedBooking.populate('car')
}

function deleteBooking(bookingId, userId) {
  const id = new ObjectId(bookingId)
  const userObjectId = new ObjectId(userId)
  const deletedBooking = Booking.findOneAndDelete({ _id: id, user: userObjectId })
  return deletedBooking
}

export {
  addBooking,
  deleteBooking,
  getBookingById,
  getBookings,
  getBookingsByUser,
}