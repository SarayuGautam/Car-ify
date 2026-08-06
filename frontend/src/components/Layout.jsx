import { Outlet } from 'react-router-dom'
import CarHeader from './CarHeader.jsx'

export default function Layout({ currentUser }) {
  return (
    <div className='min-h-screen bg-brand-cream'>
      <CarHeader currentUser={currentUser} />
      <Outlet />
    </div>
  )
}
