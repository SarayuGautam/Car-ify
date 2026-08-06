import { body, validationResult } from 'express-validator'

const aiRecommendRule = [
  body('budget')
    .notEmpty()
    .isInt({ min: 1 })
    .withMessage('Budget is required and must be a positive integer'),
  body('familyMembers')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Family members must be a positive integer'),
]

const handleAiRecommendError = (req, res, next) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: errors.array()[0].msg,
    })
  }

  next()
}

export { aiRecommendRule, handleAiRecommendError }