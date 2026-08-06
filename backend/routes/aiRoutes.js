import { Router } from 'express'
import { getCarRecommendation, getCarRecommendationWithFallback, getGroqCarRecommendation } from '../controllers/aiController.js'
import { aiRecommendRule, handleAiRecommendError } from '../validators/aiValidator.js'
import { authenticationMiddleware } from '../middlewares/auth.js'

const router = Router()

router.post(
  '/recommend',
  aiRecommendRule,
  handleAiRecommendError,
  getCarRecommendation,
)

router.post(
  '/recommend-with-fallback',
  aiRecommendRule,
  handleAiRecommendError,
  getCarRecommendationWithFallback,
)

router.post(
  '/recommend-groq',
  authenticationMiddleware,
  aiRecommendRule,
  handleAiRecommendError,
  getGroqCarRecommendation,
)

export default router