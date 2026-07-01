import { useNavigate } from 'react-router-dom'
import CarButton from '../components/CarButton'
import CarGrid from '../components/CarGrid'

export default function Admin({ cars }) {
  const navigate = useNavigate()
  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      <div className='flex justify-between items-center '>
        <h2 className='text-3xl font-bold text-brand-black mb-8'>Admin</h2>
        <CarButton data='Add Car' onClick={() => navigate('/add-car')} />
      </div>
      <CarGrid cars={cars} />
    </main>
  )
}
