import { Navigate, Outlet } from 'react-router-dom'

export function ProtectedRoutes({ currentUser, isAuthLoading, adminOnly = false }) {
  if (isAuthLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-brand-charcoal'>Checking authentication...</p>
      </div>
    )
  }

  if (!currentUser) {
    return <Navigate to='/login' replace />
  }

  if (adminOnly && !currentUser.isAdmin) {
    return <Navigate to='/' replace />
  }

  return <Outlet />
}