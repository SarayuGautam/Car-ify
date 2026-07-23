import { useNavigate } from 'react-router-dom'
import { CarButton } from '../components/CarButton.jsx'
import CarGrid from '../components/CarGrid.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Admin({ cars }) {
  const navigate = useNavigate()
  const { user } = useAuth()

  function handleAddCar() {
    if (!user) {
      navigate('/login')
      return
    }
    navigate('/add-car')
  }

  return (
    <main className='max-w-7xl mx-auto px-4 py-10'>
      <div className='flex justify-between items-center'>
        <h2 className='text-3xl font-bold text-brand-black mb-8'>Admin</h2>
        <CarButton data='Add Car' onClick={handleAddCar} />
      </div>
      <CarGrid cars={cars} />
    </main>
  )
}
