import CarGrid from '../components/CarGrid'

export default function Home({ cars, addBooking }) {
  return <CarGrid cars={cars} addBooking={addBooking} />
}
