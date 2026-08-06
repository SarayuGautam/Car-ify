import { Router } from 'express'
import * as BookingController from '../controllers/bookingController.js'
import { authenticationMiddleware } from '../middlewares/auth.js'
import {
  bookingAddRule,
  bookingIdRule,
  handleBookingError,
} from '../validators/bookingValidator.js'

const bookingRouter = Router()

bookingRouter.get('/', authenticationMiddleware, BookingController.getBookings)
bookingRouter.get(
  '/:id',
  authenticationMiddleware,
  bookingIdRule,
  handleBookingError,
  BookingController.getBooking,
)
bookingRouter.post(
  '/',
  authenticationMiddleware,
  bookingAddRule,
  handleBookingError,
  BookingController.createBooking,
)
bookingRouter.delete(
  '/:id',
  authenticationMiddleware,
  bookingIdRule,
  handleBookingError,
  BookingController.deleteBooking,
)

export default bookingRouter