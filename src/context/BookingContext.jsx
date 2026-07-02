import { createContext } from 'react'

const BookingContext = createContext(null)

export function BookingProvider({ children, value }) {
  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  )
}
