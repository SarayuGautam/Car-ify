import { body, param, validationResult } from 'express-validator'

const bookingAddRule = [
  body('carId')
    .notEmpty()
    .isMongoId()
    .withMessage('Valid car ID is required'),
  body('start')
    .notEmpty()
    .isISO8601()
    .withMessage('Start date is required and must be a valid date'),
  body('end')
    .notEmpty()
    .isISO8601()
    .withMessage('End date is required and must be a valid date'),
]

const bookingIdRule = [
  param('id')
    .isMongoId()
    .withMessage('Valid booking ID is required'),
]

const handleBookingError = (req, res, next) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: errors.array()[0].msg,
    })
  }

  next()
}

export { bookingAddRule, bookingIdRule, handleBookingError }