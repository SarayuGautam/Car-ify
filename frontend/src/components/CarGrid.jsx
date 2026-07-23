import CarCard from './CarCard.jsx'

export default function CarGrid({
  cars,
  addBooking,
  isLoading = false,
  errors = [],
}) {
  const availableCars = cars?.filter((car) => car?.available).length ?? 0

  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      <div>
        <h2 className='text-2xl font-bold mb-4'>
          Available Cars ({availableCars})
        </h2>
      </div>

      {isLoading && <p className='text-brand-grey mb-4'>Loading cars...</p>}

      {errors.length > 0 && (
        <div className='mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700'>
          <p className='font-semibold'>Could not load cars:</p>
          <ul className='list-disc pl-5'>
            {errors.map((err, i) => (
              <li key={i}>{err.message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {cars?.filter(Boolean).map((car) => (
          <CarCard
            key={car._id ?? car.id}
            car={car}
            addBooking={addBooking}
          />
        ))}
      </div>
    </main>
  )
}
