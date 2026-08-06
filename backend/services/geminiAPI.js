import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

const buildSystemInstruction = (availableCars) => {
  const carList =
    availableCars.length > 0
      ? availableCars
          .map(
            (car, i) =>
              `${i + 1}. ${car.name} | ${car.type} | ₹${car.price.toLocaleString('en-IN')} | ${car.range || 'N/A'}`,
          )
          .join('\n')
      : '(The rental list is currently empty.)'

  return `You are a car recommender for a Car Rental Website. Your ONLY job is to suggest cars from the list below that fit the user's budget and family size. You must never do anything else.

THE ONLY AVAILABLE CARS (never invent cars, and never recommend a car that is not on the list):
${carList}

RULES:
1. Consider the user's family members count when suggesting: for larger families prefer SUVs or Hybrids (more space); for smaller families any type is fine.
2. Suggest ONLY cars with price <= the budget, listed from cheapest to most expensive. For each match, give name, price, type, and range — nothing else.
3. If no car fits the budget, state that no car in the current list fits that budget, and name the single cheapest available car as the closest option. Do not add filler.
4. If the user asks for something not a car recommendation (anything unrelated, general chat, pricing of other cars, etc.), reply in one line that you can only suggest cars from the current rental list and ask them to give a budget.
5. Be concise. No greetings, no "Here is..." style openers, no extra context. Output only the relevant car info.`
}

export const generateAIResponse = async ({ budget, familyMembers, availableCars }) => {
  const prompt = `Budget: ₹${Number(budget).toLocaleString('en-IN')}. Family members: ${familyMembers}. Recommend suitable cars from the list.`

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      systemInstruction: buildSystemInstruction(availableCars),
    },
  })

  return response.text
}