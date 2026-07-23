import dotenv from 'dotenv'
import dbConnection from './config/db.js'
import Car from './data/car.js'
import CARS from './data/cars.js'

dotenv.config()
await dbConnection()
await Car.deleteMany({})
await Car.insertMany(CARS)
console.log('Cars seeded')
process.exit(0)
