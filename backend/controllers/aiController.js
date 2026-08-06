import { getCars } from '../models/carModel.js'
import { generateAIResponse } from '../services/geminiAPI.js'
import { getCarRecommendation as getGroqRecommendation } from '../services/groqAPI.js'

export const getCarRecommendation = async (req, res) => {
  try {
    const { budget, familyMembers } = req.body
    const cars = await getCars()
    const availableCars = cars.filter((car) => car?.available)
    const response = await generateAIResponse({
      budget,
      familyMembers,
      availableCars,
    })
    return res.status(200).json({ data: response, provider: 'gemini' })
  } catch (error) {
    if (error.status === 401) {
      return res.status(401).json({ error: 'Please LogIn First.' })
    }
    if (error.status === 429) {
      return res.status(429).json({ error: 'Rate limit exceeded.' })
    }
    if (error.status === 500) {
      return res.status(500).json({ error: 'Internal server error.' })
    }
    return res.status(error.status || 502).json({ error: error.message })
  }
}

export const getCarRecommendationWithFallback = async (req, res) => {
  const { budget, familyMembers } = req.body
  const cars = await getCars()
  const availableCars = cars.filter((car) => car?.available)

  try {
    const response = await generateAIResponse({
      budget,
      familyMembers,
      availableCars,
    })
    return res.status(200).json({ data: response, provider: 'gemini' })
  } catch (error) {
    const primaryError = error

    try {
      const userInput = `I have a budget of ${budget}${familyMembers ? ` and ${familyMembers} family members` : ''}. Please recommend a car from the following list: ${JSON.stringify(availableCars)}`
      const recommendation = await getGroqRecommendation(userInput)
      return res.status(200).json({ data: recommendation, provider: 'groq' })
    } catch (fallbackError) {
      if (fallbackError.status === 429 || primaryError.status === 429) {
        return res.status(429).json({ error: 'Rate limit exceeded.' })
      }
      if (fallbackError.status === 500 || primaryError.status === 500) {
        return res.status(500).json({ error: 'Internal server error.' })
      }
      return res.status(primaryError.status || 502).json({
        error: primaryError.message,
      })
    }
  }
}

export const getGroqCarRecommendation = async (req, res) => {
  try {
    const { budget, familyMembers } = req.body
    const cars = await getCars()
    const availableCars = cars.filter((car) => car?.available)
    const userInput = `I have a budget of ${budget}${familyMembers ? ` and ${familyMembers} family members` : ''}. Please recommend a car from the following list: ${JSON.stringify(availableCars)}`
    const recommendation = await getGroqRecommendation(userInput)
    return res.status(200).json({ data: recommendation, provider: 'groq' })
  } catch (error) {
    if (error.status === 429) {
      return res.status(429).json({ error: 'Rate limit exceeded.' })
    }
    if (error.status === 500) {
      return res.status(500).json({ error: 'Internal server error.' })
    }
    return res.status(error.status || 502).json({ error: error.message })
  }
}
