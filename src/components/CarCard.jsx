import { useState } from 'react'
import { useBooking } from '../context/BookingContext'
import BookingModal from './BookingModal'

export default function CarCard({ car }) {
  const { addBooking } = useBooking() ?? {}
  const { name, type, price, range, available, imageUrl } = car
  const [isModalOpen, setIsModalOpen] = useState(false)

  const closeModal = () => {
    setIsModalOpen(false)
    document.body.style.overflow = ''
  }
  const openModal = () => {
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden'
  }

  function handleBooking(bookingInfo) {
    addBooking({ car, ...bookingInfo })
  }

  return (
    <>
      {isModalOpen && (
        <BookingModal
          price={price}
          closeModal={closeModal}
          onBooking={handleBooking}
        />
      )}
      <div
        className='h-80 relative rounded-2xl overflow-hidden shadow-2xl'
        style={
          imageUrl
            ? {
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }
            : { backgroundColor: '#1E1E1E' }
        }
      >
        <div className='absolute inset-0 bg-linear-to-t from-brand-black/95 via-brand-black/55 to-transparent' />

        <div className='relative p-6 text-white h-full flex flex-col justify-between'>
          <div className='flex items-center justify-between'>
            <h3 className='text-2xl font-bold tracking-tight text-brand-cream'>
              {name}
            </h3>
            <span className='bg-brand-charcoal border border-brand-grey/50 px-3 py-1 rounded-full text-xs font-semibold text-brand-cream uppercase tracking-widest'>
              {type}
            </span>
          </div>

          <h2 className='text-4xl font-extrabold text-white self-center'>
            ₹{price.toLocaleString('en-IN')}
          </h2>
          {available && addBooking && (
            <span
              onClick={openModal}
              className='px-4 py-2 rounded-full text-xs font-bold uppercase self-center text-white bg-brand-premium'
            >
              Book Now
            </span>
          )}

          <div className='flex items-center justify-between text-sm font-semibold'>
            <p className='bg-brand-black/70 px-3 py-2 rounded text-brand-grey'>
              {range}
            </p>
            <span
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white ${
                available ? 'bg-green-600' : 'bg-red-600'
              }`}
            >
              {available ? 'Available' : 'Rented'}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
