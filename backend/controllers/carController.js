import * as CarModel from '../models/carModel.js'

async function getCars(req, res) {
  try {
    const cars = await CarModel.getCars()
    return res.status(200).json(cars)
  } catch (error) {
    return res.status(500).json({ error: error.message })
  }
}

async function addCar(req, res) {
  try {
    const car = await CarModel.addCar(req.body)
    return res.status(201).json(car)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

async function updateCar(req, res) {
  try {
    const car = await CarModel.updateCar(req.body, req.params.id)
    return res.status(200).json(car)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

async function deleteCar(req, res) {
  try {
    const car = await CarModel.deleteCar(req.params.id)
    return res.status(200).json(car)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

export { addCar, deleteCar, getCars, updateCar }
