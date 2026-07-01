import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function BookingModal({ price, closeModal, onBooking }) {
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const navigate = useNavigate()

  const startDate = new Date(start)
  const endDate = new Date(end)
  const days = start && end ? Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))) : 0
  const total = price * days

  function handleBook() {
    onBooking({ start, end, days, total })
    closeModal()
    navigate('/my-bookings')
  }

  return (
    <>
      <div
        id='modalOverlay'
        onClick={e => e.target.id === 'modalOverlay' && closeModal()}
        className='fixed inset-0 p-4 flex flex-wrap justify-center items-center w-full h-full z-1000 before:fixed before:inset-0 before:w-full before:h-full before:bg-[rgba(0,0,0,0.5)]'
      >
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='modal-title'
          tabIndex='-1'
          className='w-full max-w-lg bg-white border border-slate-100 shadow-lg rounded-lg relative max-h-[95vh] overflow-y-auto outline-none p-4 md:p-6'
        >
          <button
            type='button'
            aria-label='Close modal'
            onClick={closeModal}
            className='flex items-center absolute top-6 right-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='size-3 cursor-pointer fill-slate-500 hover:fill-red-600'
              aria-hidden='true'
              viewBox='0 0 329.269 329'
            >
              <path d='M194.8 164.77 323.013 36.555c8.343-8.34 8.343-21.825 0-30.164-8.34-8.34-21.825-8.34-30.164 0L164.633 134.605 36.422 6.391c-8.344-8.34-21.824-8.34-30.164 0-8.344 8.34-8.344 21.824 0 30.164l128.21 128.215L6.259 292.984c-8.344 8.34-8.344 21.825 0 30.164a21.27 21.27 0 0 0 15.082 6.25c5.46 0 10.922-2.09 15.082-6.25l128.21-128.214 128.216 128.214a21.27 21.27 0 0 0 15.082 6.25c5.46 0 10.922-2.09 15.082-6.25 8.343-8.34 8.343-21.824 0-30.164zm0 0' />
            </svg>
          </button>

          <div>
            <div
              id='date-range-picker'
              date-rangepicker
              className='mt-10 flex items-center justify-center'
            >
              <div className='relative'>
                <div className='absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none'>
                  <svg
                    className='w-4 h-4 text-body'
                    aria-hidden='true'
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    fill='none'
                    viewBox='0 0 24 24'
                  >
                    <path
                      stroke='currentColor'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                      stroke-width='2'
                      d='M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z'
                    />
                  </svg>
                </div>
                <input
                  id='datepicker-range-start'
                  name='start'
                  type='date'
                  value={start}
                  onChange={e => setStart(e.target.value)}
                  className='block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body'
                  placeholder='Select date start'
                />
              </div>
              <span className='mx-4 text-body'>to</span>
              <div className='relative'>
                <div className='absolute inset-y-0 inset-s-0 flex items-center ps-3 pointer-events-none'>
                  <svg
                    className='w-4 h-4 text-body'
                    aria-hidden='true'
                    xmlns='http://www.w3.org/2000/svg'
                    width='24'
                    height='24'
                    fill='none'
                    viewBox='0 0 24 24'
                  >
                    <path
                      stroke='currentColor'
                      stroke-linecap='round'
                      stroke-linejoin='round'
                      stroke-width='2'
                      d='M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z'
                    />
                  </svg>
                </div>
                <input
                  id='datepicker-range-end'
                  name='end'
                  type='date'
                  value={end}
                  onChange={e => setEnd(e.target.value)}
                  className='block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand px-3 shadow-xs placeholder:text-body'
                  placeholder='Select date end'
                />
              </div>
            </div>
            {days > 0 && (
              <div className='mt-6 text-center'>
                <p className='text-sm text-brand-charcoal'>
                  {days} day{days > 1 ? 's' : ''} x ₹{price.toLocaleString('en-IN')}/day
                </p>
                <p className='text-2xl font-bold text-brand-black mt-1'>
                  Total: ₹{total.toLocaleString('en-IN')}
                </p>
              </div>
            )}
            <button
              type='button'
              onClick={handleBook}
              className='mt-5 ml-auto flex px-3.5 py-2 text-slate-900 text-sm font-semibold rounded-md cursor-pointer bg-white border border-slate-300 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-50 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:border-neutral-600'
            >
              Book
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
