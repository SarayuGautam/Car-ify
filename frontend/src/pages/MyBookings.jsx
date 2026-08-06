import { CarButton } from '../components/CarButton.jsx'

export default function MyBookings({ bookings, cancelBooking }) {
  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      <div className='flex justify-between items-center'>
        <h2 className='text-3xl font-bold text-brand-black mb-8'>My Bookings</h2>
        <h2 className='text-xl font-bold text-brand-black mb-8'>
          {bookings.length} cars booked
        </h2>
      </div>

      {bookings.length === 0 ? (
        <p className='text-brand-charcoal'>No bookings yet.</p>
      ) : (
        <ul className='space-y-4'>
          {bookings.map((b, i) => {
            const bookingId = b._id ?? b.id
            return (
              <li
                key={`${bookingId}-${i}`}
                className='border border-brand-charcoal/20 rounded-lg p-4 bg-white'
              >
                <div className='flex justify-between items-center'>
                  <div>
                    <p className='font-semibold'>{b.car.name}</p>
                    <p className='text-sm text-brand-charcoal'>
                      {b.start} to {b.end} ({b.days} day
                      {b.days > 1 ? 's' : ''})
                    </p>
                    <p className='text-lg font-bold text-brand-black mt-1'>
                      Total: ₹{Number(b.total).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <CarButton
                    data='Cancel Booking'
                    onClick={() => cancelBooking(bookingId)}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
