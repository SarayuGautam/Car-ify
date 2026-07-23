import CarGrid from '../components/CarGrid.jsx'

export default function Home({ cars, addBooking, isLoading, errors }) {
  return (
    <CarGrid
      cars={cars}
      addBooking={addBooking}
      isLoading={isLoading}
      errors={errors}
    />
  )
}
