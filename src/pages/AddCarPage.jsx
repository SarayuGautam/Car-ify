import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CarButton from '../components/CarButton'

export default function AddCarPage({ onAdd }) {
  const navigate = useNavigate()
  const [carInfo, setCarInfo] = useState({})

  function handleCarInput(e) {
    const value =
      e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setCarInfo(prev => ({ ...prev, [e.target.name]: value }))
  }

  function handleFormSubmit(e) {
    e.preventDefault()
    const newCar = { ...carInfo, id: Math.random().toString(36).substr(2, 9) }
    if (newCar.price) newCar.price = Number(newCar.price)
    onAdd(newCar)
    navigate('/admin')
  }

  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      <form onSubmit={handleFormSubmit} className='px-4 mt-6'>
        <div className='space-y-6 max-w-md mx-auto'>
          <div>
            <label
              htmlFor='name'
              className='text-slate-900 dark:text-slate-50 font-medium text-[13px] inline-block mb-1'
            >
              Car Name
            </label>
            <input
              type='text'
              id='name'
              name='name'
              value={carInfo.name ?? ''}
              onChange={handleCarInput}
              placeholder='718 Cayman'
              required
              className='px-1 py-2.5 text-sm text-slate-900 dark:text-slate-50 bg-white dark:bg-neutral-800 w-full border-b-2 border-slate-300 dark:border-neutral-700 focus:border-blue-600 outline-none'
            />
          </div>
          <div>
            <label
              htmlFor='type'
              className='text-slate-900 dark:text-slate-50 font-medium text-[13px] inline-block mb-1'
            >
              Car Type
            </label>
            <input
              type='text'
              id='type'
              name='type'
              value={carInfo.type ?? ''}
              onChange={handleCarInput}
              placeholder='Automatic/Manual'
              required
              className='px-1 py-2.5 text-sm text-slate-900 dark:text-slate-50 bg-white dark:bg-neutral-800 w-full border-b-2 border-slate-300 dark:border-neutral-700 focus:border-blue-600 outline-none'
            />
          </div>
          <div>
            <label
              htmlFor='range'
              className='text-slate-900 dark:text-slate-50 font-medium text-[13px] inline-block mb-1'
            >
              Range
            </label>
            <input
              type='text'
              id='range'
              name='range'
              value={carInfo.range ?? ''}
              onChange={handleCarInput}
              placeholder='275 km/h'
              required
              className='px-1 py-2.5 text-sm text-slate-900 dark:text-slate-50 bg-white dark:bg-neutral-800 w-full border-b-2 border-slate-300 dark:border-neutral-700 focus:border-blue-600 outline-none'
            />
          </div>
          <div>
            <label
              htmlFor='price'
              className='text-slate-900 dark:text-slate-50 font-medium text-[13px] inline-block mb-1'
            >
              Price
            </label>
            <input
              type='text'
              id='price'
              name='price'
              value={carInfo.price ?? ''}
              onChange={handleCarInput}
              placeholder='Rs 100,000'
              required
              className='px-1 py-2.5 text-sm text-slate-900 dark:text-slate-50 bg-white dark:bg-neutral-800 w-full border-b-2 border-slate-300 dark:border-neutral-700 focus:border-blue-600 outline-none'
            />
          </div>

          <div>
            <label
              htmlFor='imageUrl'
              className='text-slate-900 dark:text-slate-50 font-medium text-[13px] inline-block mb-1'
            >
              Image URL
            </label>
            <input
              type='text'
              id='imageUrl'
              name='imageUrl'
              value={carInfo.imageUrl ?? ''}
              onChange={handleCarInput}
              placeholder='https://example.com/image.jpg'
              required
              className='px-1 py-2.5 text-sm text-slate-900 dark:text-slate-50 bg-white dark:bg-neutral-800 w-full border-b-2 border-slate-300 dark:border-neutral-700 focus:border-blue-600 outline-none'
            />
          </div>

          <div className='flex items-start'>
            <label className='flex items-center group has-[input:checked]:text-slate-900'>
              <input
                id='availability'
                name='available'
                type='checkbox'
                checked={carInfo.available ?? false}
                onChange={handleCarInput}
                className='sr-only'
              />
              <span
                className='flex h-4 w-4 shrink-0 items-center justify-center rounded outline-1 outline-slate-300 dark:outline-neutral-700
                 bg-white dark:bg-neutral-800
                 group-has-[input:checked]:bg-blue-600
                 group-has-[input:checked]:outline-blue-600
                 group-focus-within:outline-2
                 group-focus-within:outline-blue-600'
                aria-hidden='true'
              >
                <svg
                  className='size-3 text-white opacity-0 group-has-[input:checked]:opacity-100'
                  viewBox='0 0 12 10'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <path d='M1 5l3 3 7-7' />
                </svg>
              </span>
              <span className='ml-3 text-sm text-slate-600 dark:text-slate-50'>
                Available
              </span>
            </label>
          </div>
          <div className='flex justify-evenly'>
            <CarButton data='Add Car' type='submit'></CarButton>
            <CarButton data='Cancel' onClick={() => navigate('/')}></CarButton>
          </div>
        </div>
      </form>
    </main>
  )
}
