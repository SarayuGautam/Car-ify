import { ObjectId } from 'mongodb'
import Car from '../data/car.js'

async function getCars() {
  return Car.find()
}

async function addCar(newCar) {
  return Car.create(newCar)
}

async function getCarById(carId) {
  const id = new ObjectId(carId)
  return Car.findById(id)
}

async function setCarAvailability(carId, available) {
  const id = new ObjectId(carId)
  return Car.findByIdAndUpdate(
    id,
    { available },
    { new: true, runValidators: true },
  )
}

async function updateCar(newCar, carId) {
  return Car.findByIdAndUpdate(carId, newCar, {
    new: true,
    runValidators: true,
  })
}

async function deleteCar(carId) {
  return Car.findByIdAndDelete(carId)
}

export { addCar, deleteCar, getCars, getCarById, setCarAvailability, updateCar }
