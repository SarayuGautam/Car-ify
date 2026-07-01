import { useState } from 'react'
import { useBooking } from '../context/BookingContext'
import CarButton from './CarButton'
import CarCard from './CarCard'

export default function CarGrid({ cars }) {
  const { addBooking } = useBooking() ?? {}
  const availableCars = cars.filter(car => car.available).length
  const carTypes = [...new Set(cars.map(car => car.type))]
  const [selectedType, setSelectedType] = useState('All')
  const filteredCars =
    selectedType === 'All'
      ? cars
      : cars.filter(car => car.type === selectedType)

  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      {addBooking && (
        <h2 className='text-xl font-bold text-center text-brand-black mb-4'>
          {availableCars} cars available
        </h2>
      )}
      <div className='flex justify-center gap-2'>
        {carTypes.map(type => (
          <CarButton
            key={type}
            data={type}
            onClick={() => setSelectedType(type)}
          ></CarButton>
        ))}
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filteredCars.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </main>
  )
}
