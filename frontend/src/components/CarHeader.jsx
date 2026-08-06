import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { useAuth } from '../context/AuthContext.jsx'

export default function CarHeader({ currentUser }) {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const displayUser = currentUser || user

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <nav
      className='flex items-center py-2 px-4 md:px-8 bg-brand-black border-b border-brand-charcoal min-h-17 relative z-20'
      aria-label='Main navigation'
    >
      <div className='max-w-7xl mx-auto flex flex-wrap items-center gap-4 w-full'>
        <input type='checkbox' id='nav-toggle' className='hidden peer' />

        <Link
          to='/'
          className='inline-block min-w-9 self-end focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded'
        >
          <span className='sr-only'>Car-ify</span>
          <img src={logo} alt='Car-ify logo' className='h-15 w-auto' />
        </Link>

        <div
          id='collapseMenu'
          className='hidden peer-checked:block lg:block max-lg:bg-brand-black max-lg:border-l max-lg:border-brand-charcoal max-lg:w-1/2 max-lg:fixed max-lg:top-0 max-lg:right-0 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto max-sm:w-full z-50 outline-none'
        >
          <div className='py-2 px-4 flex justify-between items-center border-b border-brand-charcoal sticky top-0 bg-brand-black lg:hidden max-lg:min-h-17'>
            <Link
              to='/'
              className='inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded'
            >
              <span className='sr-only'>Car-ify</span>
              <img src={logo} alt='Car-ify logo' className='h-15 w-auto' />
            </Link>
            <label
              htmlFor='nav-toggle'
              className='cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded'
            >
              <span className='sr-only'>Close main menu</span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='size-4 fill-slate-900'
                aria-hidden='true'
                viewBox='0 0 329.269 329'
              >
                <path d='M194.8 164.77 323.013 36.555c8.343-8.34 8.343-21.825 0-30.164-8.34-8.34-21.825-8.34-30.164 0L164.633 134.605 36.422 6.391c-8.344-8.34-21.824-8.34-30.164 0-8.344 8.34-8.344 21.824 0 30.164l128.21 128.215L6.259 292.984c-8.344 8.34-8.344 21.825 0 30.164a21.27 21.27 0 0 0 15.082 6.25c5.46 0 10.922-2.09 15.082-6.25l128.21-128.214 128.216 128.214a21.27 21.27 0 0 0 15.082 6.25c5.46 0 10.922-2.09 15.082-6.25 8.343-8.34 8.343-21.824 0-30.164zm0 0' />
              </svg>
            </label>
          </div>

          <ul className='flex flex-col gap-8 font-semibold text-sm text-brand-cream lg:flex-row lg:items-baseline max-lg:p-6 ml-6 lg:ml-12'>
            <li>
              <Link
                to='/'
                className='text-2xl hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                Car-ify
              </Link>
            </li>
            <li>
              <Link
                to='/'
                className='hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                Browse Dream Cars
              </Link>
            </li>
            <li>
              <Link
                to='/ai-recommend'
                className='hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                AI Recommendations
              </Link>
            </li>
            <li>
              <Link
                to='/my-bookings'
                className='hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                My Bookings
              </Link>
            </li>
            <li>
              <Link
                to='/admin'
                className='hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div className='flex items-baseline gap-4 ml-auto'>
          {displayUser ? (
            <>
              <span className='text-brand-cream text-sm font-semibold'>
                {displayUser.name}
              </span>
              <button
                type='button'
                onClick={handleLogout}
                className='py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-brand-black border border-brand-cream bg-brand-cream hover:bg-brand-grey hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream'
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                type='button'
                onClick={() => navigate('/login')}
                className='text-brand-cream text-sm font-semibold hover:text-brand-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-grey rounded'
              >
                Log in
              </button>
              <button
                type='button'
                onClick={() => navigate('/signup')}
                className='py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-brand-black border border-brand-cream bg-brand-cream hover:bg-brand-grey hover:text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream'
              >
                Sign up
              </button>
            </>
          )}

          <label
            htmlFor='nav-toggle'
            className='cursor-pointer lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 rounded'
          >
            <span className='sr-only'>Open main menu</span>
            <svg
              className='size-7 fill-slate-900'
              aria-hidden='true'
              viewBox='0 0 20 20'
              xmlns='http://www.w3.org/2000/svg'
            >
              <path
                fillRule='evenodd'
                d='M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z'
                clipRule='evenodd'
              />
            </svg>
          </label>
        </div>
      </div>
    </nav>
  )
}
