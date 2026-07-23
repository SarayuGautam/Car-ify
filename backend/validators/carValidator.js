import { body, validationResult } from 'express-validator'

const carAddRule = [
  body('name')
    .notEmpty()
    .isString()
    .trim()
    .withMessage('Car name is required'),
  body('type')
    .notEmpty()
    .isString()
    .trim()
    .withMessage('Car type is required'),
  body('price')
    .notEmpty()
    .isInt({ min: 100000 })
    .withMessage('Price must be a number greater than or equal to 100000'),
  body('available')
    .isBoolean()
    .withMessage('Available must be true or false'),
]

const handleCarAddError = (req, res, next) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: errors.array()[0].msg,
    })
  }

  next()
}

export { carAddRule, handleCarAddError }
