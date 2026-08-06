import { useState } from 'react'
import { getCarRecommendationWithFallback } from '../api/aiApi.js'
import CarCard from '../components/CarCard'

export default function AIRecommendPage({ cars, addBooking }) {
  const [budget, setBudget] = useState('')
  const [familyMembers, setFamilyMembers] = useState('')
  const [recommendedCarNames, setRecommendedCarNames] = useState([])
  const [aiResponseText, setAiResponseText] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  function parseAIResponse(text) {
    if (!text) return []
    const lines = text.split('\n').filter((line) => line.trim())
    const names = []
    for (const line of lines) {
      const pipeMatch =
        line.match(/^\d+\.\s+([^|]+)\s*\|/) || line.match(/^([^|]+)\s*\|/)
      if (pipeMatch) {
        names.push(pipeMatch[1].trim())
        continue
      }
      for (const m of line.matchAll(/\*\*([^*]+)\*\*/g)) {
        names.push(m[1].trim())
      }
    }
    return names
  }

  async function handleRecommend(e) {
    e.preventDefault()
    setError('')
    setRecommendedCarNames([])
    setAiResponseText('')
    setHasSearched(true)
    try {
      setIsLoading(true)
      const response = await getCarRecommendationWithFallback({
        budget: Number(budget),
        familyMembers: Number(familyMembers),
      })
      const names = parseAIResponse(response.data.data)
      setRecommendedCarNames(names)
      setAiResponseText(response.data.data)
    } catch (err) {
      if (err?.response?.status === 429) {
        setError(
          'We are receiving too many requests right now. Please try again in a moment.',
        )
      } else if (err?.response?.status === 400) {
        setError(
          err?.response?.data?.error ||
            'Please check your budget and family size and try again.',
        )
      } else {
        setError(
          'Something went wrong while getting recommendations. Please try again.',
        )
      }
    } finally {
      setIsLoading(false)
    }
  }

  const recommendedCars =
    cars?.filter((car) => {
      const carName = car.name.replace(/\s+/g, ' ').toLowerCase()
      if (
        recommendedCarNames.some((name) =>
          name.replace(/\s+/g, ' ').toLowerCase().includes(carName),
        )
      ) {
        return true
      }
      if (aiResponseText) {
        return (
          aiResponseText.replace(/\s+/g, ' ').toLowerCase().includes(carName)
        )
      }
      return false
    }) ?? []

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-brand-black mb-8">
        AI Car Recommendations
      </h2>

      <form onSubmit={handleRecommend} className="mb-8 space-y-4 max-w-md">
        <div>
          <label
            htmlFor="budget"
            className="mb-2 text-slate-900 dark:text-slate-50 font-medium text-sm inline-block"
          >
            Budget (₹)
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            min="1"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. 5000000"
            className="px-3 py-2.5 text-sm text-slate-900 dark:text-slate-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
          />
        </div>
        <div>
          <label
            htmlFor="familyMembers"
            className="mb-2 text-slate-900 dark:text-slate-50 font-medium text-sm inline-block"
          >
            Number of family members
          </label>
          <input
            type="number"
            id="familyMembers"
            name="familyMembers"
            min="1"
            required
            value={familyMembers}
            onChange={(e) => setFamilyMembers(e.target.value)}
            placeholder="e.g. 4"
            className="px-3 py-2.5 text-sm text-slate-900 dark:text-slate-50 rounded-md bg-white dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-brand-premium bg-brand-premium hover:bg-brand-black transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-premium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Getting recommendations...' : 'Get Recommendations'}
        </button>
      </form>

      {error && (
        <div className="mb-6 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          <p className="font-semibold">Could not get recommendations:</p>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {hasSearched && !isLoading && (
        <div>
          <h3 className="text-2xl font-bold text-brand-black mb-4">
            Recommended Cars ({recommendedCars.length})
          </h3>
          {recommendedCars.length === 0 ? (
            <p className="text-brand-grey">
              No matching cars found. Try adjusting your budget or family size.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedCars.map((car) => (
                <CarCard
                  key={car._id ?? car.id}
                  car={car}
                  addBooking={addBooking}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  )
}
